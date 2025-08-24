import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  boards: defineTable({
    name: v.string(),
    description: v.optional(v.string()),
    createdAt: v.number(),
    createdBy: v.string(),
    updatedAt: v.number(),
    isActive: v.boolean(),
    taskCount: v.optional(v.number()),
    
    // Core AI-generated fields from ProjectPlan
    boardName: v.optional(v.string()),
    applicationDescription: v.optional(v.string()),
    keyFeatures: v.optional(v.array(v.string())),
    architecture: v.optional(v.string()),
    architectureNotes: v.optional(v.string()),
    implementationApproach: v.optional(v.string()),
    developmentPhases: v.optional(v.array(v.object({
      phase: v.string(),
      description: v.string(),
      deliverables: v.array(v.string()),
    }))),
    technicalConsiderations: v.optional(v.array(v.string())),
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
    boardStructure: v.optional(v.object({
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
    })),
    contextFiles: v.optional(v.object({
      claudeMd: v.string(),
      contextMd: v.string(),
      readmeMd: v.string(),
      envLocal: v.string(),
    })),
    developmentGuidelines: v.optional(v.string()),
    
    githubOwner: v.optional(v.string()),
    githubRepo: v.optional(v.string()),
    githubInstallationId: v.optional(v.string()),
    githubConnectionStatus: v.optional(v.union(
      v.literal("connected"),
      v.literal("disconnected"),
      v.literal("error"),
      v.literal("pending")
    )),
    
    boardType: v.optional(v.union(
      v.literal("project"),
      v.literal("template"),
      v.literal("personal")
    )),
    
    visibility: v.optional(v.union(
      v.literal("public"),
      v.literal("private"),
      v.literal("team")
    )),
    
    ownerId: v.optional(v.string()),
    memberIds: v.optional(v.array(v.string())),
  })
    .index("by_name", ["name"])
    .index("by_created", ["createdAt"])
    .index("by_active", ["isActive"])
    .index("by_github_repo", ["githubOwner", "githubRepo"])
    .index("by_owner", ["ownerId"])
    .index("by_visibility", ["visibility"]),
  
  tasks: defineTable({
    boardId: v.id("boards"),
    column: v.string(),
    position: v.number(),
    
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
    
    executionLog: v.optional(v.array(v.object({
      timestamp: v.number(),
      action: v.string(),
      result: v.string(),
      error: v.optional(v.string()),
    }))),
    
    createdAt: v.number(),
    createdBy: v.string(),
    lastModifiedAt: v.number(),
    startedAt: v.optional(v.number()),
    completedAt: v.optional(v.number()),
    
    status: v.optional(v.union(v.literal("active"), v.literal("deprecated"))),
    deprecationReason: v.optional(v.string()),
    deprecatedAt: v.optional(v.number()),
    deprecatedBy: v.optional(v.string()),
    
    needsGitHubWorkflow: v.optional(v.boolean()),
    workflowMarkedAt: v.optional(v.number()),
    
    gitBranch: v.optional(v.string()),
    branchCreatedAt: v.optional(v.number()),
    pushedAt: v.optional(v.number()),
    
    isDeleted: v.optional(v.boolean()),
    deletedAt: v.optional(v.number()),
    deletedBy: v.optional(v.string()),
    deletionReason: v.optional(v.string()),
  })
    .index("by_board", ["boardId"])
    .index("by_board_column", ["boardId", "column"])
    .index("by_board_column_position", ["boardId", "column", "position"])
    .index("by_priority", ["priority"])
    .index("by_column", ["column"])
    .index("by_assignee", ["assignedTo"])
    .index("by_status", ["status"])
    .index("by_board_status", ["boardId", "status"])
    .index("by_board_not_deleted", ["boardId", "isDeleted"]),
  
  columns: defineTable({
    boardId: v.id("boards"),
    name: v.string(),
    displayName: v.string(),
    order: v.number(),
    wipLimit: v.optional(v.number()),
    color: v.optional(v.string()),
    isActive: v.boolean(),
  })
    .index("by_board", ["boardId"])
    .index("by_board_order", ["boardId", "order"]),
  
  activities: defineTable({
    boardId: v.id("boards"),
    taskId: v.id("tasks"),
    action: v.string(),
    fromColumn: v.optional(v.string()),
    toColumn: v.optional(v.string()),
    position: v.optional(v.number()),
    performedBy: v.string(),
    timestamp: v.number(),
  })
    .index("by_board_timestamp", ["boardId", "timestamp"])
    .index("by_task", ["taskId"]),
  
  presence: defineTable({
    boardId: v.id("boards"),
    userId: v.string(),
    userName: v.string(),
    currentTask: v.optional(v.id("tasks")),
    currentColumn: v.optional(v.string()),
    lastSeen: v.number(),
  })
    .index("by_board", ["boardId"])
    .index("by_board_user", ["boardId", "userId"])
    .index("by_last_seen", ["lastSeen"]),
  
  taskFileChanges: defineTable({
    taskId: v.id("tasks"),
    filePath: v.string(),
    changeType: v.union(v.literal("added"), v.literal("modified"), v.literal("deleted")),
    oldContent: v.optional(v.string()),
    newContent: v.optional(v.string()),
    diff: v.optional(v.string()),
    timestamp: v.number(),
    commitSha: v.optional(v.string()),
    branchName: v.optional(v.string()),
  })
    .index("by_task", ["taskId"])
    .index("by_file", ["filePath"])
    .index("by_timestamp", ["timestamp"]),
  
  configurations: defineTable({
    convexUrl: v.optional(v.string()),
    convexDeployment: v.optional(v.string()),
    anthropicApiKey: v.optional(v.string()),
    githubToken: v.optional(v.string()),
    githubOwner: v.optional(v.string()),
    githubRepo: v.optional(v.string()),
    enableAiFeatures: v.optional(v.boolean()),
    enableGithubIntegration: v.optional(v.boolean()),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_created", ["createdAt"]),
});