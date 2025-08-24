import { ProjectInfo } from '../components/OnboardingFlow/types';
import { ProjectPlan } from '../components/OnboardingChat/types';
import * as fs from 'fs';
import * as path from 'path';

export interface ProjectMetadata {
  name: string;
  description: string;
  type?: string;
  techStack?: string[];
  teamSize?: string;
  timeline?: string;
  boardId?: string;
  createdAt: string;
}

export interface InitializationResult {
  success: boolean;
  filesCreated: string[];
  errors?: string[];
  files: {
    claudeMd: string;
    contextMd: string;
    readmeMd: string;
    envLocal: string;
  };
}

export class ProjectInitializer {
  private static instance: ProjectInitializer;
  
  private constructor() {}
  
  static getInstance(): ProjectInitializer {
    if (!ProjectInitializer.instance) {
      ProjectInitializer.instance = new ProjectInitializer();
    }
    return ProjectInitializer.instance;
  }
  
  async initializeProject(projectInfo: ProjectInfo): Promise<InitializationResult> {
    const filesCreated: string[] = [];
    const errors: string[] = [];
    
    try {
      const metadata: ProjectMetadata = {
        name: projectInfo.name || 'New Project',
        description: projectInfo.description || '',
        type: projectInfo.type,
        techStack: projectInfo.techStack,
        teamSize: projectInfo.teamSize,
        timeline: projectInfo.timeline,
        boardId: projectInfo.boardId,
        createdAt: new Date().toISOString()
      };
      
      // Generate all context files
      const claudeContent = this.generateClaudeFile(metadata);
      const contextContent = this.generateContextFile(metadata);
      const readmeContent = this.generateReadmeFile(metadata);
      const envContent = this.generateEnvFile(metadata);
      
      // Store files in localStorage for now (in production, these would be written to the filesystem)
      localStorage.setItem('project-claude-md', claudeContent);
      localStorage.setItem('project-context-md', contextContent);
      localStorage.setItem('project-readme-md', readmeContent);
      localStorage.setItem('project-env-local', envContent);
      localStorage.setItem('project-metadata', JSON.stringify(metadata));
      
      filesCreated.push('CLAUDE.md', 'CONTEXT.md', 'README.md', '.env.local');
      
      return {
        success: true,
        filesCreated,
        files: {
          claudeMd: claudeContent,
          contextMd: contextContent,
          readmeMd: readmeContent,
          envLocal: envContent
        }
      };
    } catch (error) {
      errors.push(`Initialization error: ${error}`);
      return {
        success: false,
        filesCreated,
        errors,
        files: {
          claudeMd: '',
          contextMd: '',
          readmeMd: '',
          envLocal: ''
        }
      };
    }
  }

  async initializeProjectFromPlan(projectPlan: ProjectPlan): Promise<InitializationResult> {
    const filesCreated: string[] = [];
    const errors: string[] = [];
    
    try {
      // Load templates
      const claudeTemplate = await this.loadTemplate('CLAUDE.md.template');
      const contextTemplate = await this.loadTemplate('CONTEXT.md.template');
      const readmeTemplate = await this.loadTemplate('README.md.template');
      
      // Populate templates with project data
      const claudeContent = this.populateClaudeTemplate(claudeTemplate, projectPlan);
      const contextContent = this.populateContextTemplate(contextTemplate, projectPlan);
      const readmeContent = this.populateReadmeTemplate(readmeTemplate, projectPlan);
      const envContent = this.generateEnvFromPlan(projectPlan);
      
      // Store files in localStorage (in production, these would be written to the filesystem)
      localStorage.setItem('project-claude-md', claudeContent);
      localStorage.setItem('project-context-md', contextContent);
      localStorage.setItem('project-readme-md', readmeContent);
      localStorage.setItem('project-env-local', envContent);
      
      const metadata: ProjectMetadata = {
        name: projectPlan.boardName,
        description: projectPlan.applicationDescription,
        type: projectPlan.projectType,
        techStack: projectPlan.techStack,
        teamSize: projectPlan.teamSize,
        timeline: projectPlan.timeline,
        boardId: projectPlan.boardName,
        createdAt: new Date().toISOString()
      };
      localStorage.setItem('project-metadata', JSON.stringify(metadata));
      
      filesCreated.push('CLAUDE.md', 'CONTEXT.md', 'README.md', '.env.local');
      
      return {
        success: true,
        filesCreated,
        files: {
          claudeMd: claudeContent,
          contextMd: contextContent,
          readmeMd: readmeContent,
          envLocal: envContent
        }
      };
    } catch (error) {
      errors.push(`Initialization error: ${error}`);
      console.error('Error initializing project from plan:', error);
      return {
        success: false,
        filesCreated,
        errors,
        files: {
          claudeMd: '',
          contextMd: '',
          readmeMd: '',
          envLocal: ''
        }
      };
    }
  }

  private async loadTemplate(templateName: string): Promise<string> {
    try {
      // In a browser environment, we'll fetch the template
      // In production, this would read from the file system
      const response = await fetch(`/src/templates/${templateName}`);
      if (!response.ok) {
        throw new Error(`Failed to load template: ${templateName}`);
      }
      return await response.text();
    } catch (error) {
      console.error(`Error loading template ${templateName}:`, error);
      // Fallback to a basic template if loading fails
      if (templateName === 'CLAUDE.md.template') {
        return this.getDefaultClaudeTemplate();
      } else if (templateName === 'CONTEXT.md.template') {
        return this.getDefaultContextTemplate();
      } else if (templateName === 'README.md.template') {
        return this.getDefaultReadmeTemplate();
      }
      throw error;
    }
  }

  private populateClaudeTemplate(template: string, plan: ProjectPlan): string {
    const keyFeaturesList = plan.keyFeatures.map(feature => `- ${feature}`).join('\n');
    
    const techStack = plan.techStack && plan.techStack.length > 0 
      ? plan.techStack.map(tech => `- ${tech}`).join('\n')
      : `- React 19 with TypeScript 5.0
- Vite 5.4
- Convex (real-time, reactive database)
- Tailwind CSS 3.0
- Vitest for unit tests`;

    const replacements: Record<string, string> = {
      '{{PROJECT_NAME}}': plan.boardName,
      '{{PROJECT_DESCRIPTION}}': plan.applicationDescription.split('.')[0],
      '{{KEY_FEATURES}}': keyFeaturesList,
      '{{TECH_STACK}}': techStack,
      '{{ARCHITECTURE}}': plan.architecture
    };

    let populatedContent = template;
    for (const [placeholder, value] of Object.entries(replacements)) {
      populatedContent = populatedContent.replace(new RegExp(placeholder, 'g'), value);
    }

    return populatedContent;
  }

  private populateContextTemplate(template: string, plan: ProjectPlan): string {
    const techStack = plan.techStack && plan.techStack.length > 0
      ? `- **Frontend Framework**: ${plan.techStack.includes('React') ? 'React 19 with TypeScript 5.0' : plan.techStack[0]}
- **Build Tool**: ${plan.techStack.includes('Vite') ? 'Vite 5.4' : 'Vite 5.4'}
- **Backend**: Convex (real-time, reactive database)
- **Styling**: ${plan.techStack.includes('Tailwind') ? 'Tailwind CSS 3.0' : 'Tailwind CSS 3.0'}
- **Testing**: Vitest for unit tests
- **Code Quality**: ESLint, TypeScript strict mode`
      : `- **Frontend Framework**: React 19 with TypeScript 5.0
- **Build Tool**: Vite 5.4
- **Backend**: Convex (real-time, reactive database)
- **Styling**: Tailwind CSS 3.0
- **Testing**: Vitest for unit tests
- **Code Quality**: ESLint, TypeScript strict mode`;

    const keyFeaturesList = plan.keyFeatures.map(feature => `- ${feature}`).join('\n');
    
    const developmentPhasesList = plan.developmentPhases.map(phase => 
      `### ${phase.phase}
- **Description**: ${phase.description}
- **Deliverables**:
${phase.deliverables.map(d => `  - ${d}`).join('\n')}`
    ).join('\n\n');

    const initialTasksList = plan.suggestedTasks ? 
      plan.suggestedTasks.map((task, index) => 
        `- **${index + 1}-${task.title.toLowerCase().replace(/\s+/g, '-')}** (${task.priority}): ${task.description}`
      ).join('\n') : '- No initial tasks defined';

    const technicalConsiderationsList = plan.technicalConsiderations
      .map(consideration => `- ${consideration}`)
      .join('\n');

    const suggestedEnhancements = plan.suggestedTasks
      ?.filter(task => task.priority === 'low')
      .map(task => `- [ ] ${task.title}`)
      .join('\n') || '- [ ] To be determined';

    const currentDate = new Date().toISOString().split('T')[0];

    const replacements: Record<string, string> = {
      '{{PROJECT_NAME}}': plan.boardName,
      '{{PROJECT_DESCRIPTION}}': plan.applicationDescription.split('.')[0],
      '{{APPLICATION_DESCRIPTION}}': plan.applicationDescription,
      '{{TECH_STACK}}': techStack,
      '{{ARCHITECTURE}}': plan.architecture,
      '{{KEY_FEATURES}}': keyFeaturesList,
      '{{IMPLEMENTATION_APPROACH}}': plan.implementationApproach,
      '{{DEVELOPMENT_PHASES}}': developmentPhasesList,
      '{{INITIAL_TASKS}}': initialTasksList,
      '{{TECHNICAL_CONSIDERATIONS}}': technicalConsiderationsList,
      '{{SUGGESTED_ENHANCEMENTS}}': suggestedEnhancements,
      '{{INITIALIZATION_DATE}}': currentDate,
      '{{TASK_COUNT}}': (plan.suggestedTasks?.length || 0).toString()
    };

    let populatedContent = template;
    for (const [placeholder, value] of Object.entries(replacements)) {
      populatedContent = populatedContent.replace(new RegExp(placeholder, 'g'), value);
    }

    return populatedContent;
  }

  private getDefaultClaudeTemplate(): string {
    return `# {{PROJECT_NAME}} - AI Assistant Instructions

## 🔴 CRITICAL: CONTEXT.md UPDATE REQUIREMENT

**MANDATORY**: Update CONTEXT.md after EVERY significant change to maintain project continuity across sessions.

## Project Identity

**{{PROJECT_NAME}}** - {{PROJECT_DESCRIPTION}}

## Core Principles

### Code Quality Standards
- Write self-documenting code
- No comments - use clear naming
- Maximum 50 lines per component
- Single responsibility principle
- Composition over inheritance

## Key Features

{{KEY_FEATURES}}

## Tech Stack

{{TECH_STACK}}

## Architecture

{{ARCHITECTURE}}

## Workflow Standards

### Git Commits
- Use conventional commits
- Keep commits atomic
- Clear commit messages

### Testing
- 95% unit test coverage minimum
- Test behavior, not implementation
- Mock external dependencies

---

*Generated from meta-application template*`;
  }

  private populateReadmeTemplate(template: string, plan: ProjectPlan): string {
    const projectNameKebab = plan.boardName.toLowerCase().replace(/\s+/g, '-');
    
    // Format key features as a markdown list
    const keyFeaturesList = plan.keyFeatures.map(feature => `- ✨ ${feature}`).join('\n');
    
    // Format tech stack with more detail
    const techStackDetailed = `- **Frontend**: React 19 with TypeScript 5.0
- **Build Tool**: Vite 5.4
- **Backend**: Convex (real-time, reactive database)
- **Styling**: Tailwind CSS 3.0
- **Module Federation**: Webpack for micro-frontend architecture
- **Testing**: Vitest for unit tests, React Testing Library
- **Code Quality**: ESLint, Prettier, TypeScript strict mode`;

    // Format roadmap items from suggested tasks
    const roadmapItems = plan.suggestedTasks
      ?.filter(task => task.priority === 'low' || task.priority === 'medium')
      .slice(0, 5)
      .map(task => `- [ ] ${task.title}`)
      .join('\n') || '- [ ] Additional features to be determined';

    // Set default values for optional fields
    const repositoryUrl = `https://github.com/yourusername/${projectNameKebab}`;
    const supportEmail = 'support@example.com';
    const discordLink = '[Join Discord](#)';
    const docsLink = '[Documentation](#)';

    const replacements: Record<string, string> = {
      '{{PROJECT_NAME}}': plan.boardName,
      '{{PROJECT_NAME_KEBAB}}': projectNameKebab,
      '{{PROJECT_DESCRIPTION}}': plan.applicationDescription,
      '{{KEY_FEATURES}}': keyFeaturesList,
      '{{ARCHITECTURE}}': plan.architecture,
      '{{TECH_STACK_DETAILED}}': techStackDetailed,
      '{{REPOSITORY_URL}}': repositoryUrl,
      '{{ROADMAP_ITEMS}}': roadmapItems,
      '{{SUPPORT_EMAIL}}': supportEmail,
      '{{DISCORD_LINK}}': discordLink,
      '{{DOCS_LINK}}': docsLink
    };

    let populatedContent = template;
    for (const [placeholder, value] of Object.entries(replacements)) {
      populatedContent = populatedContent.replace(new RegExp(placeholder.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), value);
    }

    return populatedContent;
  }

  private getDefaultReadmeTemplate(): string {
    return `# {{PROJECT_NAME}}

{{PROJECT_DESCRIPTION}}

## Features

{{KEY_FEATURES}}

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- Convex account
- Git

### Installation

1. Clone the repository
2. Install dependencies: \`npm install\`
3. Set up environment variables: \`cp .env.local.example .env.local\`
4. Start development server: \`npm run dev\`

## Tech Stack

{{TECH_STACK_DETAILED}}

## Architecture

{{ARCHITECTURE}}

## Contributing

Please read our contributing guidelines before submitting PRs.

## License

MIT License

---

Generated with meta-application`;
  }

  private getDefaultContextTemplate(): string {
    return `# {{PROJECT_NAME}} Project Context

## Project Overview

**{{PROJECT_NAME}}** - {{PROJECT_DESCRIPTION}}

### Core Purpose
{{APPLICATION_DESCRIPTION}}

## Technical Architecture

### Tech Stack
{{TECH_STACK}}

### Architecture Principles
{{ARCHITECTURE}}

## Key Features

{{KEY_FEATURES}}

## Implementation Approach

{{IMPLEMENTATION_APPROACH}}

## Development Phases

{{DEVELOPMENT_PHASES}}

## Current State

### Initial Tasks
{{INITIAL_TASKS}}

### Technical Considerations
{{TECHNICAL_CONSIDERATIONS}}

## Session History

### {{INITIALIZATION_DATE}} - Project Initialization
- Project created from meta-application template
- Initial configuration completed
- {{TASK_COUNT}} initial tasks created

---

*Last Updated: {{INITIALIZATION_DATE}}*
*Generated from meta-application template*`;
  }

  private generateReadmeFromPlan(plan: ProjectPlan): string {
    const techBadges = plan.techStack?.map(tech => {
      const badges: Record<string, string> = {
        'React': '![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)',
        'TypeScript': '![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?logo=typescript)',
        'Vite': '![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?logo=vite)',
        'Node.js': '![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=node.js)',
        'Tailwind CSS': '![Tailwind](https://img.shields.io/badge/Tailwind-3.0-38B2AC?logo=tailwind-css)',
        'Tailwind': '![Tailwind](https://img.shields.io/badge/Tailwind-3.0-38B2AC?logo=tailwind-css)'
      };
      return badges[tech] || '';
    }).filter(Boolean).join(' ') || '';
    
    const projectNameSlug = plan.boardName.toLowerCase().replace(/\s+/g, '-');
    
    return `# ${plan.boardName}

${techBadges}

${plan.applicationDescription}

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Git
- Convex account
- Anthropic API key (for AI features)

### Installation

1. Clone the repository:
\`\`\`bash
git clone <repository-url>
cd ${projectNameSlug}
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Set up environment variables:
\`\`\`bash
cp .env.local.example .env.local
# Edit .env.local with your configuration
\`\`\`

4. Start the development server:
\`\`\`bash
npm run dev
\`\`\`

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📋 Key Features

${plan.keyFeatures.map(feature => `- ${feature}`).join('\n')}

## 🏗 Architecture

${plan.architecture}

## 🛠 Tech Stack

${plan.techStack?.map(tech => `- **${tech}**`).join('\n') || '- React 19\n- TypeScript 5.0\n- Vite 5.4\n- Convex\n- Tailwind CSS'}

## 📅 Development Phases

${plan.developmentPhases.map(phase => 
`### ${phase.phase}
${phase.description}

**Deliverables:**
${phase.deliverables.map(d => `- ${d}`).join('\n')}`
).join('\n\n')}

## 🎯 Implementation Approach

${plan.implementationApproach}

## ⚠️ Technical Considerations

${plan.technicalConsiderations.map(consideration => `- ${consideration}`).join('\n')}

## 🔧 Available Scripts

- \`npm run dev\` - Start development server
- \`npm run build\` - Build for production
- \`npm run preview\` - Preview production build
- \`npm run lint\` - Run ESLint
- \`npm run type-check\` - Run TypeScript compiler

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (\`git checkout -b feature/AmazingFeature\`)
3. Commit your changes (\`git commit -m 'feat: add AmazingFeature'\`)
4. Push to the branch (\`git push origin feature/AmazingFeature\`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

---

Generated with [Meta-Application](https://github.com/raquini/meta-application) on ${new Date().toLocaleDateString()}
`;
  }

  private generateEnvFromPlan(plan: ProjectPlan): string {
    return `# Convex Configuration
VITE_CONVEX_URL=

# Anthropic API Configuration
# Get your API key from: https://console.anthropic.com/settings/keys
VITE_ANTHROPIC_API_KEY=

# Module Federation (if using automated-kanban)
VITE_KANBAN_REMOTE_URL=http://localhost:3000/assets/remoteEntry.js

# GitHub Configuration (Optional)
GITHUB_TOKEN=
GITHUB_OWNER=
GITHUB_REPO=

# Project Configuration
VITE_PROJECT_NAME="${plan.boardName}"
VITE_PROJECT_DESCRIPTION="${plan.applicationDescription}"
VITE_BOARD_ID="${plan.boardName.toLowerCase().replace(/\s+/g, '-')}"

# Feature Flags
VITE_ENABLE_AI_FEATURES=true
VITE_ENABLE_GITHUB_INTEGRATION=false

# Development
VITE_DEBUG_MODE=false
`;
  }
  
  private generateClaudeFile(metadata: ProjectMetadata): string {
    const techStackSection = metadata.techStack && metadata.techStack.length > 0
      ? `## Technology Stack
${metadata.techStack.map(tech => `- ${tech}`).join('\n')}`
      : '';
    
    return `# ${metadata.name} - AI Assistant Instructions

## Project Overview
${metadata.description}

${techStackSection}

## Development Guidelines

### Code Style
- Use modern ES6+ JavaScript/TypeScript features
- Follow React best practices and hooks patterns
- Write clean, self-documenting code
- Use meaningful variable and function names
- Keep components small and focused

### Architecture Principles
- Component-based architecture
- Separation of concerns
- DRY (Don't Repeat Yourself)
- KISS (Keep It Simple, Stupid)
- YAGNI (You Aren't Gonna Need It)

### Testing Requirements
- Write unit tests for utilities and services
- Write integration tests for critical user flows
- Maintain minimum 80% code coverage
- Test edge cases and error scenarios

### Git Workflow
- Use conventional commits
- Create feature branches for new work
- Keep commits atomic and focused
- Write clear commit messages

### Performance Considerations
- Optimize bundle size
- Use code splitting where appropriate
- Implement lazy loading for heavy components
- Minimize re-renders

## Project-Specific Context
- Project Type: ${metadata.type || 'Not specified'}
- Team Size: ${metadata.teamSize || 'Not specified'}
- Timeline: ${metadata.timeline || 'Not specified'}
- Board ID: ${metadata.boardId || 'Not specified'}

## AI Behavior Guidelines
1. Always consider the project context when making suggestions
2. Prioritize code quality and maintainability
3. Suggest solutions that align with the existing tech stack
4. Provide clear explanations for technical decisions
5. Consider performance implications of suggested changes

## File Structure
\`\`\`
src/
├── components/      # React components
├── services/        # Business logic and API services
├── hooks/          # Custom React hooks
├── utils/          # Utility functions
├── types/          # TypeScript type definitions
└── assets/         # Static assets
\`\`\`

Generated on: ${metadata.createdAt}
`;
  }
  
  private generateContextFile(metadata: ProjectMetadata): string {
    return `# ${metadata.name} - Project Context

## Project Information
- **Name**: ${metadata.name}
- **Description**: ${metadata.description}
- **Type**: ${metadata.type || 'Not specified'}
- **Created**: ${metadata.createdAt}

## Technical Details
- **Tech Stack**: ${metadata.techStack?.join(', ') || 'Not specified'}
- **Team Size**: ${metadata.teamSize || 'Not specified'}
- **Timeline**: ${metadata.timeline || 'Not specified'}

## Current State
- Project initialized with AI-powered board creation
- Onboarding flow completed
- Board ID: ${metadata.boardId || 'Not specified'}

## Session History

### ${new Date().toLocaleDateString()} - Project Initialization
- Created project structure
- Generated context files
- Set up development environment
- Initialized Kanban board

## Architecture Decisions

### Frontend Framework
- **Decision**: React 19 with TypeScript
- **Rationale**: Modern, type-safe development with latest React features
- **Alternatives Considered**: Vue.js, Angular
- **Trade-offs**: Learning curve for team members unfamiliar with TypeScript

### State Management
- **Decision**: Convex for real-time state
- **Rationale**: Built-in real-time sync, type safety, and excellent DX
- **Alternatives Considered**: Redux, Zustand
- **Trade-offs**: Vendor lock-in, requires Convex backend

### Build Tool
- **Decision**: Vite
- **Rationale**: Fast HMR, native ESM support, excellent performance
- **Alternatives Considered**: Webpack, Parcel
- **Trade-offs**: Less mature ecosystem compared to Webpack

## Development Workflow
1. Tasks are managed in the Kanban board
2. Each task follows the workflow: New → Ready → In Development → Developed → Approved → Done
3. AI assistance available for task creation and board management
4. Automated context generation for better AI understanding

## Key Features
- AI-powered board creation
- Multi-step onboarding flow
- Real-time collaboration via Convex
- Module Federation for component sharing
- Automated project initialization

## Important Notes
- Always update this file when making significant changes
- Document architectural decisions with rationale
- Keep session history current for context preservation
- Update metrics when available

## Metrics
- Tasks Created: 0
- Tasks Completed: 0
- AI Interactions: 0
- Board Created: ${metadata.boardId ? 'Yes' : 'No'}
`;
  }
  
  private generateReadmeFile(metadata: ProjectMetadata): string {
    const techBadges = metadata.techStack?.map(tech => {
      const badges: Record<string, string> = {
        'React': '![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)',
        'TypeScript': '![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?logo=typescript)',
        'Vite': '![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?logo=vite)',
        'Node.js': '![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=node.js)',
        'Tailwind CSS': '![Tailwind](https://img.shields.io/badge/Tailwind-3.0-38B2AC?logo=tailwind-css)'
      };
      return badges[tech] || '';
    }).filter(Boolean).join(' ') || '';
    
    return `# ${metadata.name}

${techBadges}

${metadata.description}

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Git
- Anthropic API key (for AI features)

### Installation

1. Clone the repository:
\`\`\`bash
git clone <repository-url>
cd ${metadata.name.toLowerCase().replace(/\s+/g, '-')}
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Set up environment variables:
\`\`\`bash
cp .env.local.example .env.local
# Edit .env.local with your configuration
\`\`\`

4. Start the development server:
\`\`\`bash
npm run dev
\`\`\`

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

\`\`\`
${metadata.name.toLowerCase().replace(/\s+/g, '-')}/
├── src/
│   ├── components/       # React components
│   ├── services/        # Business logic
│   ├── hooks/          # Custom hooks
│   ├── utils/          # Utilities
│   └── types/          # TypeScript types
├── public/             # Static assets
├── convex/            # Convex backend
└── package.json       # Dependencies
\`\`\`

## 🛠 Tech Stack

${metadata.techStack?.map(tech => `- **${tech}**`).join('\n') || '- Not specified'}

## 📋 Features

- ✅ AI-powered task management
- ✅ Real-time collaboration
- ✅ Kanban board interface
- ✅ Automated project initialization
- ✅ Module Federation support

## 🔧 Available Scripts

- \`npm run dev\` - Start development server
- \`npm run build\` - Build for production
- \`npm run preview\` - Preview production build
- \`npm run lint\` - Run ESLint
- \`npm run type-check\` - Run TypeScript compiler

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (\`git checkout -b feature/AmazingFeature\`)
3. Commit your changes (\`git commit -m 'Add some AmazingFeature'\`)
4. Push to the branch (\`git push origin feature/AmazingFeature\`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 👥 Team

Team Size: ${metadata.teamSize || 'Not specified'}

## 📅 Timeline

${metadata.timeline || 'Not specified'}

---

Generated with [Meta-Application](https://github.com/raquini/meta-application) on ${new Date().toLocaleDateString()}
`;
  }
  
  private generateEnvFile(metadata: ProjectMetadata): string {
    return `# Convex Configuration
VITE_CONVEX_URL=

# Anthropic API Configuration
# Get your API key from: https://console.anthropic.com/settings/keys
VITE_ANTHROPIC_API_KEY=

# GitHub Configuration (Optional)
GITHUB_TOKEN=
GITHUB_OWNER=
GITHUB_REPO=

# Project Configuration
VITE_PROJECT_NAME="${metadata.name}"
VITE_PROJECT_DESCRIPTION="${metadata.description}"
VITE_BOARD_ID="${metadata.boardId || ''}"

# Feature Flags
VITE_ENABLE_AI_FEATURES=true
VITE_ENABLE_GITHUB_INTEGRATION=false

# Development
VITE_DEBUG_MODE=false
`;
  }
  
  getStoredFile(filename: string): string | null {
    const fileMap: Record<string, string> = {
      'CLAUDE.md': 'project-claude-md',
      'CONTEXT.md': 'project-context-md',
      'README.md': 'project-readme-md',
      '.env.local': 'project-env-local'
    };
    
    const key = fileMap[filename];
    return key ? localStorage.getItem(key) : null;
  }
  
  getProjectMetadata(): ProjectMetadata | null {
    const stored = localStorage.getItem('project-metadata');
    return stored ? JSON.parse(stored) : null;
  }
  
  updateContextFile(content: string): void {
    localStorage.setItem('project-context-md', content);
  }
  
  appendToContextHistory(entry: string): void {
    const current = this.getStoredFile('CONTEXT.md') || '';
    const updatedContent = current.replace(
      '## Session History',
      `## Session History\n\n${entry}`
    );
    this.updateContextFile(updatedContent);
  }
}

export const projectInitializer = ProjectInitializer.getInstance();