import { AIExecutableTask, Priority, TaskColumn } from '@/types/ai-task.types';

export interface TaskValidationError {
  field: string;
  message: string;
}

export interface TaskValidationResult {
  isValid: boolean;
  errors: TaskValidationError[];
}

export function validateTaskMetadata(metadata: AIExecutableTask['metadata']): TaskValidationError[] {
  const errors: TaskValidationError[] = [];
  
  if (!metadata.id || metadata.id.trim().length === 0) {
    errors.push({ field: 'metadata.id', message: 'Task ID is required' });
  }
  
  if (!metadata.title || metadata.title.trim().length === 0) {
    errors.push({ field: 'metadata.title', message: 'Task title is required' });
  }
  
  if (metadata.title && metadata.title.length > 200) {
    errors.push({ field: 'metadata.title', message: 'Task title must be under 200 characters' });
  }
  
  if (!metadata.boardId) {
    errors.push({ field: 'metadata.boardId', message: 'Board ID is required' });
  }
  
  const validColumns: TaskColumn[] = ['new_task', 'ready_for_development', 'in_development', 'developed', 'human_approved', 'done'];
  if (!validColumns.includes(metadata.column)) {
    errors.push({ field: 'metadata.column', message: 'Invalid task column' });
  }
  
  const validPriorities: Priority[] = ['critical', 'high', 'medium', 'low'];
  if (!validPriorities.includes(metadata.priority)) {
    errors.push({ field: 'metadata.priority', message: 'Invalid priority level' });
  }
  
  if (metadata.estimatedMinutes < 0) {
    errors.push({ field: 'metadata.estimatedMinutes', message: 'Estimated time must be positive' });
  }
  
  if (!Array.isArray(metadata.tags)) {
    errors.push({ field: 'metadata.tags', message: 'Tags must be an array' });
  }
  
  return errors;
}

export function validateTaskContext(context: AIExecutableTask['context']): TaskValidationError[] {
  const errors: TaskValidationError[] = [];
  
  if (!context.problemStatement || context.problemStatement.trim().length === 0) {
    errors.push({ field: 'context.problemStatement', message: 'Problem statement is required' });
  }
  
  if (!context.businessValue || context.businessValue.trim().length === 0) {
    errors.push({ field: 'context.businessValue', message: 'Business value is required' });
  }
  
  if (!context.userStory || context.userStory.trim().length === 0) {
    errors.push({ field: 'context.userStory', message: 'User story is required' });
  }
  
  if (!context.currentState?.description) {
    errors.push({ field: 'context.currentState.description', message: 'Current state description is required' });
  }
  
  if (!context.desiredState?.description) {
    errors.push({ field: 'context.desiredState.description', message: 'Desired state description is required' });
  }
  
  return errors;
}

export function validateTaskImplementation(implementation: AIExecutableTask['implementation']): TaskValidationError[] {
  const errors: TaskValidationError[] = [];
  
  if (!implementation.approach || implementation.approach.trim().length === 0) {
    errors.push({ field: 'implementation.approach', message: 'Implementation approach is required' });
  }
  
  if (!Array.isArray(implementation.steps) || implementation.steps.length === 0) {
    errors.push({ field: 'implementation.steps', message: 'At least one implementation step is required' });
  }
  
  implementation.steps.forEach((step, index) => {
    if (!step.title) {
      errors.push({ field: `implementation.steps[${index}].title`, message: 'Step title is required' });
    }
    if (!step.description) {
      errors.push({ field: `implementation.steps[${index}].description`, message: 'Step description is required' });
    }
  });
  
  return errors;
}

export function validateAIExecutableTask(task: AIExecutableTask): TaskValidationResult {
  const errors: TaskValidationError[] = [];
  
  errors.push(...validateTaskMetadata(task.metadata));
  errors.push(...validateTaskContext(task.context));
  errors.push(...validateTaskImplementation(task.implementation));
  
  if (!task.acceptanceCriteria?.functional || task.acceptanceCriteria.functional.length === 0) {
    errors.push({ field: 'acceptanceCriteria.functional', message: 'At least one functional acceptance criterion is required' });
  }
  
  if (!task.testSpecifications?.coverageRequirements) {
    errors.push({ field: 'testSpecifications.coverageRequirements', message: 'Test coverage requirements are required' });
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}

let taskCounter = 0;

export function createDefaultTask(boardId: string, createdBy: string): Partial<AIExecutableTask> {
  taskCounter++;
  return {
    metadata: {
      id: `TASK-${Date.now()}-${taskCounter}`,
      version: '1.0.0',
      boardId,
      column: 'new_task',
      title: '',
      priority: 'medium',
      estimatedMinutes: 120,
      tags: [],
      requiredExpertise: [],
      createdAt: Date.now(),
      createdBy,
      lastModifiedAt: Date.now(),
      assignedTo: 'ai'
    },
    instructionReferences: {
      primaryInstructions: [],
      secondaryInstructions: []
    },
    context: {
      problemStatement: '',
      businessValue: '',
      userStory: '',
      currentState: {
        description: '',
        painPoints: [],
        files: []
      },
      desiredState: {
        description: '',
        benefits: [],
        files: []
      },
      assumptions: [],
      constraints: [],
      outOfScope: []
    },
    dependencies: {
      taskDependencies: [],
      technicalDependencies: {
        packages: [],
        apis: [],
        services: [],
        files: []
      },
      knowledgeDependencies: {
        concepts: [],
        documentation: [],
        examples: []
      }
    },
    testSpecifications: {
      approach: 'TDD',
      unitTests: [],
      integrationTests: [],
      coverageRequirements: {
        unit: 95,
        integration: 100,
        statements: 95,
        branches: 95,
        functions: 95,
        lines: 95
      }
    },
    implementation: {
      approach: '',
      steps: []
    },
    acceptanceCriteria: {
      functional: [],
      nonFunctional: []
    },
    validation: {
      preImplementation: [],
      duringImplementation: [],
      postImplementation: [],
      automatedChecks: {
        linting: {
          command: 'npm run lint',
          expectedOutput: 'No linting errors',
          autoFix: true
        },
        typeChecking: {
          command: 'npm run typecheck',
          expectedOutput: 'No type errors'
        },
        testing: {
          command: 'npm test',
          expectedOutput: 'All tests pass',
          coverageReport: true
        },
        building: {
          command: 'npm run build',
          expectedOutput: 'Build successful'
        }
      }
    },
    errorHandling: {
      anticipatedErrors: [],
      recoveryStrategies: {
        rollbackProcedure: [],
        fallbackOptions: [],
        escalationPath: ''
      }
    }
  };
}