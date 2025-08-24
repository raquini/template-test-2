import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

const columnDefinitions = [
  { 
    id: "new_task",
    name: "New Task",
    description: "Tasks awaiting triage",
    order: 0,
    allowedTransitions: ["ready_for_development"]
  },
  {
    id: "ready_for_development",
    name: "Ready for Development",
    description: "Tasks ready to be worked on",
    order: 1,
    allowedTransitions: ["new_task", "in_development"]
  },
  {
    id: "in_development",
    name: "In Development",
    description: "Tasks being actively worked on",
    order: 2,
    allowedTransitions: ["ready_for_development", "developed"]
  },
  {
    id: "developed",
    name: "Developed",
    description: "Tasks completed, awaiting review",
    order: 3,
    allowedTransitions: ["in_development", "human_approved", "ready_for_development"]
  },
  {
    id: "human_approved",
    name: "Human Approved",
    description: "Tasks approved by human reviewer",
    order: 4,
    allowedTransitions: ["developed", "done", "in_development"]
  },
  {
    id: "done",
    name: "Done",
    description: "Tasks fully completed",
    order: 5,
    allowedTransitions: ["human_approved"]
  }
];

export const getColumnDefinitions = query({
  args: {},
  handler: async () => {
    return columnDefinitions;
  },
});

export const getColumnById = query({
  args: {
    columnId: v.string(),
  },
  handler: async (_ctx, args) => {
    const column = columnDefinitions.find(c => c.id === args.columnId);
    
    if (!column) {
      throw new Error("Column not found");
    }
    
    return column;
  },
});

export const validateColumnTransition = query({
  args: {
    fromColumn: v.string(),
    toColumn: v.string(),
  },
  handler: async (_ctx, args) => {
    const sourceColumn = columnDefinitions.find(
      c => c.id === args.fromColumn
    );
    
    if (!sourceColumn) {
      throw new Error("Source column not found");
    }
    
    const targetColumn = columnDefinitions.find(
      c => c.id === args.toColumn
    );
    
    if (!targetColumn) {
      throw new Error("Target column not found");
    }
    
    const isAllowed = sourceColumn.allowedTransitions.includes(
      args.toColumn
    );
    
    return {
      allowed: isAllowed,
      reason: isAllowed 
        ? "Transition allowed"
        : `Cannot move from ${sourceColumn.name} to ${targetColumn.name}`
    };
  },
});

export const moveTaskToColumn = mutation({
  args: {
    taskId: v.id("tasks"),
    targetColumn: v.string(),
  },
  handler: async (ctx, args) => {
    const task = await ctx.db.get(args.taskId);
    
    if (!task) {
      throw new Error("Task not found");
    }
    
    const sourceColumn = columnDefinitions.find(
      c => c.id === task.column
    );
    
    if (!sourceColumn) {
      throw new Error("Invalid source column");
    }
    
    const targetColumn = columnDefinitions.find(
      c => c.id === args.targetColumn
    );
    
    if (!targetColumn) {
      throw new Error("Invalid target column");
    }
    
    const isAllowed = sourceColumn.allowedTransitions.includes(
      args.targetColumn
    );
    
    if (!isAllowed) {
      throw new Error(
        `Cannot move from ${sourceColumn.name} to ${targetColumn.name}`
      );
    }
    
    const tasksInTargetColumn = await ctx.db
      .query("tasks")
      .withIndex("by_board_column")
      .filter(q => 
        q.and(
          q.eq(q.field("boardId"), task.boardId),
          q.eq(q.field("column"), args.targetColumn)
        )
      )
      .collect();
    
    const maxPosition = tasksInTargetColumn.reduce(
      (max, t) => Math.max(max, t.position),
      -1
    );
    
    const tasksInSourceColumn = await ctx.db
      .query("tasks")
      .withIndex("by_board_column")
      .filter(q =>
        q.and(
          q.eq(q.field("boardId"), task.boardId),
          q.eq(q.field("column"), task.column)
        )
      )
      .collect();
    
    for (const otherTask of tasksInSourceColumn) {
      if (otherTask.position > task.position) {
        await ctx.db.patch(otherTask._id, {
          position: otherTask.position - 1,
          lastModifiedAt: Date.now(),
        });
      }
    }
    
    const updateData: {
      column: string;
      position: number;
      lastModifiedAt: number;
      startedAt?: number;
      completedAt?: number;
    } = {
      column: args.targetColumn,
      position: maxPosition + 1,
      lastModifiedAt: Date.now(),
    };
    
    if (args.targetColumn === "in_development" && !task.startedAt) {
      updateData.startedAt = Date.now();
    }
    
    if (args.targetColumn === "done" && !task.completedAt) {
      updateData.completedAt = Date.now();
    }
    
    await ctx.db.patch(args.taskId, updateData);
    
    return {
      taskId: args.taskId,
      movedFrom: task.column,
      movedTo: args.targetColumn,
    };
  },
});

export const getColumnStatistics = query({
  args: {
    boardId: v.id("boards"),
  },
  handler: async (ctx, args) => {
    const allTasks = await ctx.db
      .query("tasks")
      .withIndex("by_board", q => q.eq("boardId", args.boardId))
      .collect();
    
    const statistics = columnDefinitions.map(column => {
      const tasksInColumn = allTasks.filter(
        task => task.column === column.id
      );
      
      const totalEstimatedMinutes = tasksInColumn.reduce(
        (sum, task) => sum + (task.estimatedMinutes || 0),
        0
      );
      
      const totalActualMinutes = tasksInColumn.reduce(
        (sum, task) => sum + (task.actualMinutes || 0),
        0
      );
      
      const priorityCounts = {
        critical: 0,
        high: 0,
        medium: 0,
        low: 0,
      };
      
      tasksInColumn.forEach(task => {
        const priority = task.priority as keyof typeof priorityCounts;
        if (priority in priorityCounts) {
          priorityCounts[priority]++;
        }
      });
      
      return {
        columnId: column.id,
        columnName: column.name,
        taskCount: tasksInColumn.length,
        totalEstimatedMinutes,
        totalActualMinutes,
        priorityCounts,
      };
    });
    
    return statistics;
  },
});

export const bulkMoveTasksToColumn = mutation({
  args: {
    taskIds: v.array(v.id("tasks")),
    targetColumn: v.string(),
  },
  handler: async (ctx, args) => {
    const targetColumn = columnDefinitions.find(
      c => c.id === args.targetColumn
    );
    
    if (!targetColumn) {
      throw new Error("Invalid target column");
    }
    
    const movedTasks = [];
    const failedTasks = [];
    
    for (const taskId of args.taskIds) {
      try {
        const task = await ctx.db.get(taskId);
        
        if (!task) {
          failedTasks.push({
            taskId,
            reason: "Task not found"
          });
          continue;
        }
        
        const sourceColumn = columnDefinitions.find(
          c => c.id === task.column
        );
        
        if (!sourceColumn) {
          failedTasks.push({
            taskId,
            reason: "Invalid source column"
          });
          continue;
        }
        
        const isAllowed = sourceColumn.allowedTransitions.includes(
          args.targetColumn
        );
        
        if (!isAllowed) {
          failedTasks.push({
            taskId,
            reason: `Cannot move from ${sourceColumn.name} to ${targetColumn.name}`
          });
          continue;
        }
        
        const tasksInTargetColumn = await ctx.db
          .query("tasks")
          .withIndex("by_board_column")
          .filter(q =>
            q.and(
              q.eq(q.field("boardId"), task.boardId),
              q.eq(q.field("column"), args.targetColumn)
            )
          )
          .collect();
        
        const maxPosition = tasksInTargetColumn.reduce(
          (max, t) => Math.max(max, t.position),
          -1
        );
        
        const updateData: {
          column: string;
          position: number;
          lastModifiedAt: number;
          startedAt?: number;
          completedAt?: number;
        } = {
          column: args.targetColumn,
          position: maxPosition + 1,
          lastModifiedAt: Date.now(),
        };
        
        if (args.targetColumn === "in_development" && !task.startedAt) {
          updateData.startedAt = Date.now();
        }
        
        if (args.targetColumn === "done" && !task.completedAt) {
          updateData.completedAt = Date.now();
        }
        
        await ctx.db.patch(taskId, updateData);
        
        movedTasks.push({
          taskId,
          movedFrom: task.column,
          movedTo: args.targetColumn,
        });
      } catch (error) {
        failedTasks.push({
          taskId,
          reason: error instanceof Error ? error.message : "Unknown error"
        });
      }
    }
    
    return {
      movedCount: movedTasks.length,
      failedCount: failedTasks.length,
      movedTasks,
      failedTasks,
    };
  },
});