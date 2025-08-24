import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Main mutation to create a board from AI-generated ProjectPlan
export const createBoard = mutation({
  args: {
    // Core fields
    boardName: v.string(),
    applicationDescription: v.string(),
    keyFeatures: v.array(v.string()),
    architecture: v.string(),
    implementationApproach: v.string(),
    developmentPhases: v.array(v.object({
      phase: v.string(),
      description: v.string(),
      deliverables: v.array(v.string()),
    })),
    technicalConsiderations: v.array(v.string()),
    
    // Optional suggested tasks
    suggestedTasks: v.optional(v.array(v.object({
      title: v.string(),
      description: v.string(),
      priority: v.union(
        v.literal("critical"),
        v.literal("high"),
        v.literal("medium"),
        v.literal("low")
      ),
    }))),
    
    // Meta-application specific fields
    projectType: v.optional(v.union(
      v.literal("web-app"),
      v.literal("mobile-app"),
      v.literal("api"),
      v.literal("library"),
      v.literal("other")
    )),
    techStack: v.optional(v.array(v.string())),
    teamSize: v.optional(v.union(
      v.literal("solo"),
      v.literal("small"),
      v.literal("medium"),
      v.literal("large")
    )),
    timeline: v.optional(v.string()),
    
    // Board structure
    boardStructure: v.object({
      columns: v.array(v.object({
        name: v.string(),
        description: v.string(),
        order: v.number(),
      })),
      initialTasks: v.optional(v.array(v.object({
        title: v.string(),
        description: v.string(),
        column: v.string(),
        priority: v.union(
          v.literal("critical"),
          v.literal("high"),
          v.literal("medium"),
          v.literal("low")
        ),
      }))),
    }),
    
    // Context files
    contextFiles: v.object({
      claudeMd: v.string(),
      contextMd: v.string(),
      readmeMd: v.string(),
      envLocal: v.string(),
    }),
  },
  handler: async (ctx, args) => {
    // Check for duplicate board names
    const existingBoard = await ctx.db
      .query("boards")
      .filter(q => q.eq(q.field("boardName"), args.boardName))
      .first();
    
    if (existingBoard) {
      throw new Error(`Board with name "${args.boardName}" already exists`);
    }
    
    // Create the board with all fields
    const boardId = await ctx.db.insert("boards", {
      // Legacy name field for compatibility
      name: args.boardName,
      
      // Core AI-generated fields
      boardName: args.boardName,
      applicationDescription: args.applicationDescription,
      keyFeatures: args.keyFeatures,
      architecture: args.architecture,
      architectureNotes: args.architecture, // Duplicate for compatibility
      implementationApproach: args.implementationApproach,
      developmentPhases: args.developmentPhases,
      technicalConsiderations: args.technicalConsiderations,
      suggestedTasks: args.suggestedTasks,
      
      // Meta-application specific fields
      projectType: args.projectType,
      techStack: args.techStack || ["React 19", "TypeScript", "Vite", "Convex", "Tailwind CSS"],
      teamSize: args.teamSize,
      timeline: args.timeline,
      boardStructure: args.boardStructure,
      contextFiles: args.contextFiles,
      
      // Standard board fields
      description: args.applicationDescription,
      createdAt: Date.now(),
      createdBy: "system",
      updatedAt: Date.now(),
      isActive: true,
      taskCount: 0,
      
      // Set default board type and visibility
      boardType: "project",
      visibility: "private",
    });
    
    return boardId;
  },
});

// Create initial tasks from AI suggestions
export const createInitialTasks = mutation({
  args: {
    boardId: v.id("boards"),
    suggestedTasks: v.array(v.object({
      title: v.string(),
      description: v.string(),
      priority: v.union(
        v.literal("critical"),
        v.literal("high"),
        v.literal("medium"),
        v.literal("low")
      ),
    })),
  },
  handler: async (ctx, args) => {
    const board = await ctx.db.get(args.boardId);
    if (!board) {
      throw new Error("Board not found");
    }
    
    // Map priority to column
    const priorityToColumn = {
      critical: "ready_for_development",
      high: "ready_for_development",
      medium: "backlog",
      low: "ideas",
    };
    
    // Create tasks in parallel
    const taskIds = await Promise.all(
      args.suggestedTasks.map(async (suggestedTask, index) => {
        const column = priorityToColumn[suggestedTask.priority];
        
        // Generate a simple task ID
        const taskNumber = (board.taskCount || 0) + index + 1;
        const taskId = `${taskNumber}-${suggestedTask.title.toLowerCase().replace(/\s+/g, '-').substring(0, 20)}`;
        
        // Create the task with minimal required fields
        const id = await ctx.db.insert("tasks", {
          boardId: args.boardId,
          column,
          position: index,
          
          taskId,
          version: "1.0.0",
          title: suggestedTask.title,
          priority: suggestedTask.priority,
          estimatedMinutes: suggestedTask.priority === "critical" ? 240 : 
                           suggestedTask.priority === "high" ? 180 : 
                           suggestedTask.priority === "medium" ? 120 : 60,
          tags: ["ai-generated", "initial"],
          requiredExpertise: [],
          
          problemStatement: suggestedTask.description,
          businessValue: `Priority ${suggestedTask.priority} task identified by AI during project planning`,
          userStory: `As a developer, I need to ${suggestedTask.title.toLowerCase()} to progress the project`,
          currentStateDescription: "Task not started",
          desiredStateDescription: suggestedTask.description,
          assumptions: ["Resources are available", "Dependencies will be resolved"],
          constraints: [],
          outOfScope: [],
          
          implementationApproach: "To be determined during task execution",
          implementationSteps: [],
          
          testSpecs: {
            unit: {
              description: "Tests to be defined",
              coverage: 95,
              testCases: ["To be determined"],
            },
          },
          
          acceptanceCriteria: {
            criteria: [suggestedTask.description],
            validationSteps: ["Complete the task as described"],
          },
          
          aiGuidance: {
            approach: "Follow best practices and project guidelines",
            codePatterns: [],
            avoidPatterns: [],
            successIndicators: ["Task completed successfully"],
          },
          
          createdAt: Date.now(),
          createdBy: "ai-generator",
          lastModifiedAt: Date.now(),
          status: "active",
        });
        
        return id;
      })
    );
    
    // Update board task count
    await ctx.db.patch(args.boardId, {
      taskCount: (board.taskCount || 0) + args.suggestedTasks.length,
      updatedAt: Date.now(),
    });
    
    return taskIds;
  },
});

// Simplified mutation for manual board creation
export const createSimpleBoard = mutation({
  args: {
    name: v.string(),
    description: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    // Check for duplicate names
    const existingBoard = await ctx.db
      .query("boards")
      .filter(q => q.eq(q.field("name"), args.name))
      .first();
    
    if (existingBoard) {
      throw new Error(`Board with name "${args.name}" already exists`);
    }
    
    const boardId = await ctx.db.insert("boards", {
      name: args.name,
      boardName: args.name,
      description: args.description,
      createdAt: Date.now(),
      createdBy: "system",
      updatedAt: Date.now(),
      isActive: true,
      taskCount: 0,
      boardType: "project",
      visibility: "private",
    });
    
    return boardId;
  },
});

// Update board details
export const updateBoard = mutation({
  args: {
    boardId: v.id("boards"),
    boardName: v.optional(v.string()),
    description: v.optional(v.string()),
    applicationDescription: v.optional(v.string()),
    timeline: v.optional(v.string()),
    teamSize: v.optional(v.union(
      v.literal("solo"),
      v.literal("small"),
      v.literal("medium"),
      v.literal("large")
    )),
  },
  handler: async (ctx, args) => {
    const board = await ctx.db.get(args.boardId);
    if (!board) {
      throw new Error("Board not found");
    }
    
    const updates: any = {
      updatedAt: Date.now(),
    };
    
    if (args.boardName !== undefined) {
      // Check for duplicate names if changing
      if (args.boardName !== board.boardName) {
        const existingBoard = await ctx.db
          .query("boards")
          .filter(q => q.eq(q.field("boardName"), args.boardName))
          .first();
        
        if (existingBoard) {
          throw new Error(`Board with name "${args.boardName}" already exists`);
        }
      }
      updates.boardName = args.boardName;
      updates.name = args.boardName; // Keep legacy field in sync
    }
    
    if (args.description !== undefined) {
      updates.description = args.description;
    }
    
    if (args.applicationDescription !== undefined) {
      updates.applicationDescription = args.applicationDescription;
    }
    
    if (args.timeline !== undefined) {
      updates.timeline = args.timeline;
    }
    
    if (args.teamSize !== undefined) {
      updates.teamSize = args.teamSize;
    }
    
    await ctx.db.patch(args.boardId, updates);
    
    return { success: true };
  },
});

// Get all boards
export const getBoardList = query({
  handler: async (ctx) => {
    const boards = await ctx.db
      .query("boards")
      .filter(q => q.eq(q.field("isActive"), true))
      .order("desc")
      .collect();
    
    return boards;
  },
});

// Get a single board by ID
export const getBoardById = query({
  args: { boardId: v.id("boards") },
  handler: async (ctx, args) => {
    const board = await ctx.db.get(args.boardId);
    
    if (!board) {
      throw new Error("Board not found");
    }
    
    if (!board.isActive) {
      throw new Error("Board is archived");
    }
    
    return board;
  },
});

// Get board by name
export const getBoardByName = query({
  args: { boardName: v.string() },
  handler: async (ctx, args) => {
    const board = await ctx.db
      .query("boards")
      .filter(q => 
        q.and(
          q.eq(q.field("boardName"), args.boardName),
          q.eq(q.field("isActive"), true)
        )
      )
      .first();
    
    return board;
  },
});

// Archive a board (soft delete)
export const archiveBoard = mutation({
  args: { boardId: v.id("boards") },
  handler: async (ctx, args) => {
    const board = await ctx.db.get(args.boardId);
    
    if (!board) {
      throw new Error("Board not found");
    }
    
    if (!board.isActive) {
      throw new Error("Board is already archived");
    }
    
    await ctx.db.patch(args.boardId, {
      isActive: false,
      updatedAt: Date.now(),
    });
    
    return { success: true, message: "Board archived successfully" };
  },
});

// Restore an archived board
export const restoreBoard = mutation({
  args: { boardId: v.id("boards") },
  handler: async (ctx, args) => {
    const board = await ctx.db.get(args.boardId);
    
    if (!board) {
      throw new Error("Board not found");
    }
    
    if (board.isActive) {
      throw new Error("Board is already active");
    }
    
    await ctx.db.patch(args.boardId, {
      isActive: true,
      updatedAt: Date.now(),
    });
    
    return { success: true, message: "Board restored successfully" };
  },
});

// Get tasks for a board
export const getTasksByBoard = query({
  args: { boardId: v.id("boards") },
  handler: async (ctx, args) => {
    const tasks = await ctx.db
      .query("tasks")
      .withIndex("by_board", q => q.eq("boardId", args.boardId))
      .filter(q => q.neq(q.field("isDeleted"), true))
      .collect();
    
    return tasks;
  },
});

// Get board statistics
export const getBoardStats = query({
  args: { boardId: v.id("boards") },
  handler: async (ctx, args) => {
    const board = await ctx.db.get(args.boardId);
    
    if (!board) {
      throw new Error("Board not found");
    }
    
    // Get task count from tasks table if it exists
    const tasks = await ctx.db
      .query("tasks")
      .filter(q => q.eq(q.field("boardId"), args.boardId))
      .collect();
    
    return {
      boardName: board.boardName || board.name,
      taskCount: tasks.length,
      createdAt: board.createdAt,
      updatedAt: board.updatedAt,
      isActive: board.isActive,
      projectType: board.projectType,
      teamSize: board.teamSize,
      hasContextFiles: !!board.contextFiles,
      columnCount: board.boardStructure?.columns?.length || 0,
    };
  },
});