import { describe, it, expect } from 'vitest';
import { 
  validateAIExecutableTask, 
  createDefaultTask,
  validateTaskMetadata,
  validateTaskContext,
  validateTaskImplementation
} from '../task-validation';
import { AIExecutableTask, Priority, TaskColumn } from '@/types/ai-task.types';

describe('task-validation', () => {
  describe('createDefaultTask', () => {
    it('creates a valid default task with required fields', () => {
      const task = createDefaultTask('board123', 'user456');
      
      expect(task.metadata.boardId).toBe('board123');
      expect(task.metadata.createdBy).toBe('user456');
      expect(task.metadata.id).toMatch(/^TASK-/);
      expect(task.metadata.version).toBe('1.0.0');
      expect(task.metadata.priority).toBe('medium');
      expect(task.metadata.column).toBe('new_task');
    });
    
    it('generates unique task IDs', () => {
      const task1 = createDefaultTask('board1', 'user1');
      const task2 = createDefaultTask('board1', 'user1');
      
      expect(task1.metadata.id).not.toBe(task2.metadata.id);
    });
  });
  
  describe('validateTaskMetadata', () => {
    it('validates required metadata fields', () => {
      const validMetadata = {
        id: 'TASK-001',
        boardId: 'board123',
        version: '1.0.0',
        title: 'Test Task',
        priority: 'high' as Priority,
        column: 'new_task' as TaskColumn,
        estimatedMinutes: 60,
        tags: [],
        requiredExpertise: [],
        createdBy: 'user123',
        createdAt: Date.now(),
        lastModifiedAt: Date.now()
      };
      
      const errors = validateTaskMetadata(validMetadata);
      expect(errors).toHaveLength(0);
    });
    
    it('returns errors for missing required fields', () => {
      const invalidMetadata = {
        id: '',
        boardId: 'board123',
        version: '1.0.0',
        title: '',
        priority: 'high' as Priority,
        column: 'new_task' as TaskColumn,
        estimatedMinutes: -1,
        tags: [],
        requiredExpertise: [],
        createdBy: 'user123',
        createdAt: Date.now(),
        lastModifiedAt: Date.now()
      };
      
      const errors = validateTaskMetadata(invalidMetadata);
      expect(errors).toContainEqual({ field: 'metadata.id', message: 'Task ID is required' });
      expect(errors).toContainEqual({ field: 'metadata.title', message: 'Task title is required' });
      expect(errors).toContainEqual({ field: 'metadata.estimatedMinutes', message: 'Estimated time must be positive' });
    });
    
    it('validates priority values', () => {
      const metadata = {
        id: 'TASK-001',
        boardId: 'board123',
        version: '1.0.0',
        title: 'Test Task',
        priority: 'invalid' as Priority,
        column: 'new_task' as TaskColumn,
        estimatedMinutes: 60,
        tags: [],
        requiredExpertise: [],
        createdBy: 'user123',
        createdAt: Date.now(),
        lastModifiedAt: Date.now()
      };
      
      const errors = validateTaskMetadata(metadata);
      expect(errors).toContainEqual({ field: 'metadata.priority', message: 'Invalid priority level' });
    });
  });
  
  describe('validateTaskContext', () => {
    it('validates required context fields', () => {
      const validContext = {
        problemStatement: 'Problem to solve',
        businessValue: 'Business value provided',
        userStory: 'As a user, I want...',
        currentState: {
          description: 'Current state',
          painPoints: [],
          files: []
        },
        desiredState: {
          description: 'Desired state',
          benefits: [],
          files: []
        },
        assumptions: [],
        constraints: [],
        outOfScope: []
      };
      
      const errors = validateTaskContext(validContext);
      expect(errors).toHaveLength(0);
    });
    
    it('returns errors for missing required fields', () => {
      const invalidContext = {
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
      };
      
      const errors = validateTaskContext(invalidContext);
      expect(errors).toContainEqual({ field: 'context.problemStatement', message: 'Problem statement is required' });
      expect(errors).toContainEqual({ field: 'context.businessValue', message: 'Business value is required' });
      expect(errors).toContainEqual({ field: 'context.userStory', message: 'User story is required' });
      expect(errors).toContainEqual({ field: 'context.currentState.description', message: 'Current state description is required' });
      expect(errors).toContainEqual({ field: 'context.desiredState.description', message: 'Desired state description is required' });
    });
  });
  
  describe('validateTaskImplementation', () => {
    it('validates implementation with steps', () => {
      const validImplementation = {
        approach: 'Implementation approach',
        steps: [
          {
            stepNumber: 1,
            title: 'Step 1',
            description: 'First step'
          }
        ]
      };
      
      const errors = validateTaskImplementation(validImplementation);
      expect(errors).toHaveLength(0);
    });
    
    it('returns error for missing approach', () => {
      const invalidImplementation = {
        approach: '',
        steps: []
      };
      
      const errors = validateTaskImplementation(invalidImplementation);
      expect(errors).toContainEqual({ field: 'implementation.approach', message: 'Implementation approach is required' });
    });
    
    it('returns error for empty steps', () => {
      const invalidImplementation = {
        approach: 'Approach',
        steps: []
      };
      
      const errors = validateTaskImplementation(invalidImplementation);
      expect(errors).toContainEqual({ field: 'implementation.steps', message: 'At least one implementation step is required' });
    });
  });
  
  describe('validateAIExecutableTask', () => {
    it('validates a complete valid task', () => {
      const task = createDefaultTask('board123', 'user456');
      
      // Add required fields that createDefaultTask doesn't set
      task.metadata!.title = 'Test Task';
      task.context!.problemStatement = 'Problem to solve';
      task.context!.businessValue = 'Business value';
      task.context!.userStory = 'As a user, I want...';
      task.context!.currentState!.description = 'Current state';
      task.context!.desiredState!.description = 'Desired state';
      task.implementation!.approach = 'Test approach';
      task.implementation!.steps = [{
        stepNumber: 1,
        title: 'Step 1',
        description: 'First step',
        files: []
      }];
      task.acceptanceCriteria!.functional = [{
        id: 'func-1',
        given: 'Given',
        when: 'When',
        then: 'Then',
        priority: 'high'
      }];
      
      const result = validateAIExecutableTask(task as AIExecutableTask);
      
      if (!result.isValid) {
        console.log('Validation errors:', result.errors);
      }
      
      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });
    
    it('collects all validation errors', () => {
      const invalidTask: AIExecutableTask = {
        metadata: {
          id: '',
          boardId: 'board123',
          version: '1.0.0',
          title: '',
          priority: 'medium',
          column: 'new_task',
          estimatedMinutes: -1,
          tags: [],
          requiredExpertise: [],
          createdBy: 'user123',
          createdAt: Date.now(),
          lastModifiedAt: Date.now()
        },
        instructionReferences: {
          primaryInstructions: [],
          secondaryInstructions: []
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
        implementation: {
          approach: '',
          steps: []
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
        acceptance: {
          criteria: [],
          validationSteps: []
        },
        validation: {
          preImplementation: [],
          duringImplementation: [],
          postImplementation: [],
          automatedChecks: {
            linting: {
              command: 'npm run lint',
              expectedOutput: 'No errors',
              autoFix: true
            },
            typeChecking: {
              command: 'npm run typecheck',
              expectedOutput: 'No errors'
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
        },
        aiGuidance: {
          executionMode: 'autonomous',
          decisionPoints: [],
          checkpoints: [],
          rollbackPoints: []
        },
        executionTracking: {
          estimatedDuration: 120,
          actualDuration: 0,
          attempts: [],
          currentAttempt: 0,
          lastExecutionTime: 0,
          completionPercentage: 0,
          blockers: [],
          completedSteps: [],
          remainingSteps: []
        }
      };
      
      const result = validateAIExecutableTask(invalidTask);
      
      expect(result.isValid).toBe(false);
      expect(result.errors.length).toBeGreaterThan(0);
      expect(result.errors).toContainEqual({ field: 'metadata.id', message: 'Task ID is required' });
      expect(result.errors).toContainEqual({ field: 'metadata.title', message: 'Task title is required' });
      expect(result.errors).toContainEqual({ field: 'context.problemStatement', message: 'Problem statement is required' });
    });
  });
});