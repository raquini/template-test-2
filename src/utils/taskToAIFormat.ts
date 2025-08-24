export const transformTaskToAIFormat = (task: any) => {
  // Create the AI-executable task format matching the AIExecutableTask interface
  return {
    metadata: {
      id: task.taskId || task._id,
      version: task.version || '1.0.0',
      parentTaskId: task.parentTaskId,
      boardId: task.boardId,
      column: task.column,
      title: task.title,
      epic: task.epic,
      priority: task.priority || 'medium',
      estimatedMinutes: task.estimatedMinutes || 60,
      actualMinutes: task.actualMinutes,
      tags: task.tags || [],
      requiredExpertise: task.requiredExpertise || [],
      createdAt: task.createdAt || task._creationTime,
      createdBy: task.createdBy || 'user',
      lastModifiedAt: task.updatedAt || task._creationTime,
      assignedTo: task.assignedTo || 'ai'
    },
    
    instructionReferences: task.instructionReferences || {
      primaryInstructions: task.instructionFiles?.map((file: string) => ({
        file: file,
        sections: [],
        rules: []
      })) || [],
      secondaryInstructions: []
    },
    
    context: {
      problemStatement: task.problemStatement || task.objective || '',
      businessValue: task.businessValue || '',
      userStory: task.userStory || '',
      currentState: {
        description: task.currentStateDescription || '',
        painPoints: task.currentPainPoints || [],
        files: task.currentFiles || []
      },
      desiredState: {
        description: task.desiredStateDescription || '',
        benefits: task.desiredBenefits || [],
        files: task.desiredFiles || []
      },
      assumptions: task.assumptions || [],
      constraints: task.constraints || [],
      outOfScope: task.outOfScope || []
    },
    
    dependencies: {
      taskDependencies: task.dependencies || [],
      technicalDependencies: {
        packages: task.packages || [],
        apis: task.apis || [],
        services: task.services || [],
        files: task.fileDependencies || []
      },
      knowledgeDependencies: {
        concepts: task.requiredConcepts || [],
        documentation: task.requiredDocs || [],
        examples: task.exampleReferences || []
      }
    },
    
    testSpecifications: {
      approach: task.testApproach || 'TDD',
      unitTests: task.unitTests || [],
      integrationTests: task.integrationTests || [],
      e2eTests: task.e2eTests,
      coverageRequirements: {
        unit: 95,
        integration: 100,
        statements: 95,
        branches: 95,
        functions: 95,
        lines: 95
      },
      testTemplates: task.testTemplates
    },
    
    implementation: {
      approach: task.implementationApproach || task.approach || '',
      steps: task.implementationSteps || task.steps || [],
      codeTemplates: task.codeTemplates,
      patterns: task.patterns
    },
    
    acceptanceCriteria: {
      functional: task.acceptanceCriteria?.functional || 
        task.acceptanceCriteria?.criteria?.map((c: any, i: number) => ({
          id: `ac_func_${i + 1}`,
          description: typeof c === 'string' ? c : c.description,
          priority: 'must',
          givenWhenThen: {
            given: typeof c === 'string' ? 'System is ready' : c.given || '',
            when: typeof c === 'string' ? 'Task is executed' : c.when || '',
            then: typeof c === 'string' ? c : c.then || ''
          },
          verification: {
            type: 'automated',
            method: 'test',
            command: task.testCommand || 'npm test',
            expectedResult: task.successIndicator || 'All tests pass'
          }
        })) || [],
      nonFunctional: task.acceptanceCriteria?.nonFunctional || []
    },
    
    validation: {
      preImplementation: task.preValidation || [],
      duringImplementation: task.duringValidation || [],
      postImplementation: task.postValidation || [],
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
          command: task.testCommand || 'npm test',
          expectedOutput: task.successIndicator || 'All tests pass',
          coverageReport: true
        },
        building: {
          command: 'npm run build',
          expectedOutput: 'Build successful'
        }
      },
      manualChecks: task.manualChecks,
      performanceChecks: task.performanceChecks
    },
    
    errorHandling: {
      anticipatedErrors: task.anticipatedErrors || [],
      recoveryStrategies: {
        rollbackProcedure: task.rollbackSteps || [],
        fallbackOptions: task.fallbackOptions || [],
        escalationPath: task.escalationPath || 'Request human assistance'
      },
      debugging: task.debugging
    },
    
    documentation: {
      inlineDocumentation: {
        style: 'JSDoc',
        namingConventions: ['camelCase for variables', 'PascalCase for components'],
      },
      technicalDocumentation: task.technicalDocs,
      userDocumentation: task.userDocs,
      updates: {
        readme: false,
        changelog: false,
        other: []
      }
    },
    
    aiGuidance: {
      executionMode: task.executionMode || 'autonomous',
      decisionPoints: task.decisionPoints || [],
      successSignals: task.successIndicators || [],
      failureSignals: task.failureIndicators || [],
      progressTracking: {
        checkpoints: [
          { name: 'Setup complete', percentage: 25, verification: 'Files created', artifacts: [] },
          { name: 'Core logic done', percentage: 50, verification: 'Implementation complete', artifacts: [] },
          { name: 'Tests passing', percentage: 75, verification: 'All tests green', artifacts: [] },
          { name: 'Fully complete', percentage: 100, verification: 'All criteria met', artifacts: [] }
        ],
        reportingFormat: 'markdown'
      },
      learningFeedback: task.learningFeedback
    },
    
    executionLog: {
      attempts: task.executionAttempts || [],
      metrics: task.executionMetrics,
      feedback: task.executionFeedback
    }
  };
};