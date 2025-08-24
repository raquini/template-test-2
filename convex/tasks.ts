import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const createTask = mutation({
  args: {
    boardId: v.id("boards"),
    column: v.string(),
    
    taskId: v.string(),
    version: v.string(),
    parentTaskId: v.optional(v.string()),
    title: v.string(),
    epic: v.optional(v.string()),
    priority: v.string(),
    estimatedMinutes: v.number(),
    actualMinutes: v.optional(v.number()),
    tags: v.array(v.string()),
    requiredExpertise: v.array(v.string()),
    assignedTo: v.optional(v.string()),
    
    problemStatement: v.string(),
    businessValue: v.string(),
    userStory: v.string(),
    currentStateDescription: v.string(),
    desiredStateDescription: v.string(),
    assumptions: v.array(v.string()),
    constraints: v.array(v.string()),
    outOfScope: v.array(v.string()),
    
    implementationApproach: v.string(),
    implementationSteps: v.array(v.object({
      stepNumber: v.number(),
      title: v.string(),
      description: v.string(),
      command: v.optional(v.string()),
      code: v.optional(v.string()),
      expectedOutcome: v.optional(v.string())
    })),
    
    testSpecs: v.object({
      unit: v.optional(v.object({
        description: v.string(),
        coverage: v.number(),
        testFiles: v.optional(v.array(v.string())),
        testCases: v.array(v.string()),
      })),
      integration: v.optional(v.object({
        description: v.string(),
        endpoints: v.optional(v.array(v.string())),
        scenarios: v.array(v.string()),
      })),
    }),
    
    acceptanceCriteria: v.object({
      criteria: v.array(v.string()),
      validationSteps: v.array(v.string()),
    }),
    
    aiGuidance: v.object({
      approach: v.string(),
      codePatterns: v.array(v.string()),
      avoidPatterns: v.array(v.string()),
      successIndicators: v.array(v.string()),
    }),
    
    instructionReferences: v.optional(v.object({
      primaryInstructions: v.array(v.object({
        file: v.string(),
        sections: v.array(v.string()),
        rules: v.array(v.string()),
      })),
    })),
    
    createdBy: v.string(),
  },
  handler: async (ctx, args) => {
    const board = await ctx.db.get(args.boardId);
    if (!board) {
      throw new Error("Board not found");
    }
    
    if (!args.title || args.title.trim().length === 0) {
      throw new Error("Task title is required");
    }
    
    const validColumns = [
      "new_task",
      "ready_for_development",
      "in_development",
      "developed",
      "human_approved",
      "done"
    ];
    
    if (!validColumns.includes(args.column)) {
      throw new Error(`Invalid column. Must be one of: ${validColumns.join(", ")}`);
    }
    
    const existingTasksInColumn = await ctx.db
      .query("tasks")
      .withIndex("by_board_column")
      .filter(q => 
        q.and(
          q.eq(q.field("boardId"), args.boardId),
          q.eq(q.field("column"), args.column)
        )
      )
      .collect();
    
    const maxPosition = existingTasksInColumn.reduce(
      (max, task) => Math.max(max, task.position),
      -1
    );
    
    const taskId = await ctx.db.insert("tasks", {
      boardId: args.boardId,
      column: args.column,
      position: maxPosition + 1,
      status: "active",
      
      taskId: args.taskId,
      version: args.version,
      parentTaskId: args.parentTaskId,
      title: args.title.trim(),
      epic: args.epic,
      priority: args.priority,
      estimatedMinutes: args.estimatedMinutes,
      actualMinutes: args.actualMinutes,
      tags: args.tags,
      requiredExpertise: args.requiredExpertise,
      assignedTo: args.assignedTo,
      
      problemStatement: args.problemStatement,
      businessValue: args.businessValue,
      userStory: args.userStory,
      currentStateDescription: args.currentStateDescription,
      desiredStateDescription: args.desiredStateDescription,
      assumptions: args.assumptions,
      constraints: args.constraints,
      outOfScope: args.outOfScope,
      
      implementationApproach: args.implementationApproach,
      implementationSteps: args.implementationSteps,
      testSpecs: args.testSpecs,
      acceptanceCriteria: args.acceptanceCriteria,
      aiGuidance: args.aiGuidance,
      instructionReferences: args.instructionReferences,
      
      createdAt: Date.now(),
      createdBy: args.createdBy,
      lastModifiedAt: Date.now(),
    });
    
    await ctx.db.patch(args.boardId, {
      taskCount: (board.taskCount || 0) + 1,
      updatedAt: Date.now(),
    });
    
    return taskId;
  },
});

export const getTaskById = query({
  args: {
    taskId: v.id("tasks"),
  },
  handler: async (ctx, args) => {
    const task = await ctx.db.get(args.taskId);
    
    if (!task) {
      throw new Error("Task not found");
    }
    
    if (task.isDeleted) {
      throw new Error("Task has been deleted");
    }
    
    return task;
  },
});

export const getTasksByBoard = query({
  args: {
    boardId: v.id("boards"),
  },
  handler: async (ctx, args) => {
    const tasks = await ctx.db
      .query("tasks")
      .withIndex("by_board", q => q.eq("boardId", args.boardId))
      .filter(q => 
        q.and(
          q.or(
            q.eq(q.field("status"), "active"),
            q.eq(q.field("status"), undefined)
          ),
          q.or(
            q.eq(q.field("isDeleted"), false),
            q.eq(q.field("isDeleted"), undefined)
          )
        )
      )
      .collect();
    
    return tasks;
  },
});

export const getTasksByBoardAndColumn = query({
  args: {
    boardId: v.id("boards"),
    column: v.string(),
  },
  handler: async (ctx, args) => {
    const tasks = await ctx.db
      .query("tasks")
      .withIndex("by_board_column_position")
      .filter(q => 
        q.and(
          q.eq(q.field("boardId"), args.boardId),
          q.eq(q.field("column"), args.column),
          q.or(
            q.eq(q.field("status"), "active"),
            q.eq(q.field("status"), undefined)
          ),
          q.or(
            q.eq(q.field("isDeleted"), false),
            q.eq(q.field("isDeleted"), undefined)
          )
        )
      )
      .collect();
    
    return tasks.sort((a, b) => a.position - b.position);
  },
});

export const moveTask = mutation({
  args: {
    taskId: v.id("tasks"),
    newColumn: v.string(),
    newPosition: v.number(),
  },
  handler: async (ctx, args) => {
    const task = await ctx.db.get(args.taskId);
    
    if (!task) {
      throw new Error("Task not found");
    }
    
    const validColumns = [
      "new_task",
      "ready_for_development",
      "in_development",
      "developed",
      "human_approved",
      "done"
    ];
    
    if (!validColumns.includes(args.newColumn)) {
      throw new Error(`Invalid column. Must be one of: ${validColumns.join(", ")}`);
    }
    
    const isMovingColumn = task.column !== args.newColumn;
    const oldColumn = task.column;
    const oldPosition = task.position;
    
    if (isMovingColumn) {
      const tasksInOldColumn = await ctx.db
        .query("tasks")
        .withIndex("by_board_column_position")
        .filter(q =>
          q.and(
            q.eq(q.field("boardId"), task.boardId),
            q.eq(q.field("column"), oldColumn)
          )
        )
        .collect();
      
      for (const otherTask of tasksInOldColumn) {
        if (otherTask.position > oldPosition) {
          await ctx.db.patch(otherTask._id, {
            position: otherTask.position - 1,
            lastModifiedAt: Date.now(),
          });
        }
      }
    }
    
    const tasksInNewColumn = await ctx.db
      .query("tasks")
      .withIndex("by_board_column_position", q =>
        q.eq("boardId", task.boardId).eq("column", args.newColumn)
      )
      .collect();
    
    const filteredTasks = isMovingColumn 
      ? tasksInNewColumn 
      : tasksInNewColumn.filter(t => t._id !== args.taskId);
    
    for (const otherTask of filteredTasks) {
      if (otherTask.position >= args.newPosition) {
        await ctx.db.patch(otherTask._id, {
          position: otherTask.position + 1,
          lastModifiedAt: Date.now(),
        });
      }
    }
    
    await ctx.db.patch(args.taskId, {
      column: args.newColumn,
      position: args.newPosition,
      lastModifiedAt: Date.now(),
      ...(args.newColumn === "in_development" && !task.startedAt 
        ? { startedAt: Date.now() } 
        : {}),
      ...(args.newColumn === "done" && !task.completedAt 
        ? { completedAt: Date.now() } 
        : {}),
    });
    
    return args.taskId;
  },
});

export const updateTask = mutation({
  args: {
    taskId: v.id("tasks"),
    title: v.optional(v.string()),
    problemStatement: v.optional(v.string()),
    businessValue: v.optional(v.string()),
    priority: v.optional(v.string()),
    assignedTo: v.optional(v.string()),
    estimatedMinutes: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const task = await ctx.db.get(args.taskId);
    
    if (!task) {
      throw new Error("Task not found");
    }
    
    const updates: Partial<{
      title: string;
      problemStatement: string;
      businessValue: string;
      priority: string;
      assignedTo?: string;
      estimatedMinutes: number;
      lastModifiedAt: number;
    }> = {
      lastModifiedAt: Date.now(),
    };
    
    if (args.title !== undefined) {
      if (!args.title || args.title.trim().length === 0) {
        throw new Error("Task title cannot be empty");
      }
      updates.title = args.title.trim();
    }
    
    if (args.problemStatement !== undefined) {
      updates.problemStatement = args.problemStatement.trim();
    }
    
    if (args.businessValue !== undefined) {
      updates.businessValue = args.businessValue.trim();
    }
    
    if (args.priority !== undefined) {
      const validPriorities = ["critical", "high", "medium", "low"];
      if (!validPriorities.includes(args.priority)) {
        throw new Error(`Invalid priority. Must be one of: ${validPriorities.join(", ")}`);
      }
      updates.priority = args.priority;
    }
    
    if (args.assignedTo !== undefined) {
      updates.assignedTo = args.assignedTo;
    }
    
    if (args.estimatedMinutes !== undefined) {
      if (args.estimatedMinutes < 0) {
        throw new Error("Estimated minutes cannot be negative");
      }
      updates.estimatedMinutes = args.estimatedMinutes;
    }
    
    await ctx.db.patch(args.taskId, updates);
    
    return args.taskId;
  },
});

export const createTaskFromAI = mutation({
  args: {
    boardId: v.id("boards"),
    task: v.object({
      metadata: v.object({
        taskId: v.string(),
        version: v.string(),
        parentTaskId: v.optional(v.string()),
        title: v.string(),
        epic: v.optional(v.string()),
        priority: v.string(),
        column: v.string(),
        estimatedMinutes: v.number(),
        actualMinutes: v.optional(v.number()),
        tags: v.array(v.string()),
        requiredExpertise: v.array(v.string()),
        assignedTo: v.optional(v.string()),
      }),
      context: v.object({
        problemStatement: v.string(),
        businessValue: v.string(),
        userStory: v.string(),
        currentStateDescription: v.string(),
        desiredStateDescription: v.string(),
        assumptions: v.array(v.string()),
        constraints: v.array(v.string()),
        outOfScope: v.array(v.string()),
      }),
      implementation: v.object({
        approach: v.string(),
        steps: v.array(v.object({
          stepNumber: v.number(),
          title: v.string(),
          description: v.string(),
          command: v.optional(v.string()),
          code: v.optional(v.string()),
          expectedOutcome: v.optional(v.string())
        })),
      }),
      testing: v.object({
        unit: v.optional(v.object({
          description: v.string(),
          coverage: v.number(),
          testFiles: v.optional(v.array(v.string())),
          testCases: v.array(v.string()),
        })),
        integration: v.optional(v.object({
          description: v.string(),
          endpoints: v.optional(v.array(v.string())),
          scenarios: v.array(v.string()),
        })),
      }),
      acceptance: v.object({
        criteria: v.array(v.string()),
        validationSteps: v.array(v.string()),
      }),
      aiGuidance: v.object({
        approach: v.string(),
        codePatterns: v.array(v.string()),
        avoidPatterns: v.array(v.string()),
        successIndicators: v.array(v.string()),
      }),
      instructionReferences: v.optional(v.object({
        primaryInstructions: v.array(v.object({
          file: v.string(),
          sections: v.array(v.string()),
          rules: v.array(v.string()),
        })),
      })),
      executionLog: v.optional(v.array(v.object({
        timestamp: v.number(),
        action: v.string(),
        result: v.string(),
        error: v.optional(v.string()),
      }))),
    }),
    createdBy: v.string(),
  },
  handler: async (ctx, args) => {
    const board = await ctx.db.get(args.boardId);
    if (!board) {
      throw new Error("Board not found");
    }
    
    const { metadata, context, implementation, testing, acceptance, aiGuidance, instructionReferences, executionLog } = args.task;
    
    const validColumns = [
      "new_task",
      "ready_for_development",
      "in_development",
      "developed",
      "human_approved",
      "done"
    ];
    
    if (!validColumns.includes(metadata.column)) {
      throw new Error(`Invalid column. Must be one of: ${validColumns.join(", ")}`);
    }
    
    const existingTasksInColumn = await ctx.db
      .query("tasks")
      .withIndex("by_board_column", q => 
        q.eq("boardId", args.boardId).eq("column", metadata.column)
      )
      .collect();
    
    const maxPosition = existingTasksInColumn.reduce(
      (max, task) => Math.max(max, task.position),
      -1
    );
    
    const taskId = await ctx.db.insert("tasks", {
      boardId: args.boardId,
      column: metadata.column,
      position: maxPosition + 1,
      status: "active",
      
      taskId: metadata.taskId,
      version: metadata.version,
      parentTaskId: metadata.parentTaskId,
      title: metadata.title,
      epic: metadata.epic,
      priority: metadata.priority,
      estimatedMinutes: metadata.estimatedMinutes,
      actualMinutes: metadata.actualMinutes,
      tags: metadata.tags,
      requiredExpertise: metadata.requiredExpertise,
      assignedTo: metadata.assignedTo,
      
      problemStatement: context.problemStatement,
      businessValue: context.businessValue,
      userStory: context.userStory,
      currentStateDescription: context.currentStateDescription,
      desiredStateDescription: context.desiredStateDescription,
      assumptions: context.assumptions,
      constraints: context.constraints,
      outOfScope: context.outOfScope,
      
      implementationApproach: implementation.approach,
      implementationSteps: implementation.steps,
      
      testSpecs: testing,
      acceptanceCriteria: acceptance,
      aiGuidance,
      instructionReferences,
      executionLog,
      
      createdAt: Date.now(),
      createdBy: args.createdBy,
      lastModifiedAt: Date.now(),
    });
    
    await ctx.db.patch(args.boardId, {
      taskCount: (board.taskCount || 0) + 1,
      updatedAt: Date.now(),
    });
    
    return taskId;
  },
});

export const softDeleteTask = mutation({
  args: { 
    taskId: v.id("tasks"),
    reason: v.optional(v.string()),
    deletedBy: v.optional(v.string())
  },
  handler: async (ctx, args) => {
    const task = await ctx.db.get(args.taskId);
    if (!task) {
      throw new Error("Task not found");
    }
    
    if (task.isDeleted) {
      throw new Error("Task is already deleted");
    }
    
    await ctx.db.patch(args.taskId, {
      isDeleted: true,
      deletedAt: Date.now(),
      deletedBy: args.deletedBy || "system",
      deletionReason: args.reason || "Manual deletion",
      lastModifiedAt: Date.now(),
    });
    
    return args.taskId;
  },
});

export const bulkSoftDeleteTestTasks = mutation({
  args: { 
    boardId: v.id("boards"),
    deletedBy: v.optional(v.string())
  },
  handler: async (ctx, args) => {
    const tasks = await ctx.db
      .query("tasks")
      .withIndex("by_board", (q) => q.eq("boardId", args.boardId))
      .collect();
    
    const testTaskPatterns = ["TEST", "DEBUG", "TASK-TEST"];
    const deletedTasks = [];
    
    for (const task of tasks) {
      const isTestTask = testTaskPatterns.some(pattern => 
        task.taskId.toUpperCase().startsWith(pattern)
      );
      
      if (isTestTask && !task.isDeleted) {
        await ctx.db.patch(task._id, {
          isDeleted: true,
          deletedAt: Date.now(),
          deletedBy: args.deletedBy || "system",
          deletionReason: "Test task cleanup",
          lastModifiedAt: Date.now(),
        });
        deletedTasks.push(task.taskId);
      }
    }
    
    return {
      deletedCount: deletedTasks.length,
      deletedTasks
    };
  },
});

export const deleteTask = mutation({
  args: {
    taskId: v.id("tasks"),
  },
  handler: async (ctx, args) => {
    const task = await ctx.db.get(args.taskId);
    
    if (!task) {
      throw new Error("Task not found");
    }
    
    const board = await ctx.db.get(task.boardId);
    if (board) {
      await ctx.db.patch(task.boardId, {
        taskCount: Math.max(0, (board.taskCount || 1) - 1),
        updatedAt: Date.now(),
      });
    }
    
    const tasksInColumn = await ctx.db
      .query("tasks")
      .withIndex("by_board_column_position", q =>
        q.eq("boardId", task.boardId).eq("column", task.column)
      )
      .collect();
    
    for (const otherTask of tasksInColumn) {
      if (otherTask.position > task.position) {
        await ctx.db.patch(otherTask._id, {
          position: otherTask.position - 1,
          lastModifiedAt: Date.now(),
        });
      }
    }
    
    await ctx.db.delete(args.taskId);
    
    return args.taskId;
  },
});