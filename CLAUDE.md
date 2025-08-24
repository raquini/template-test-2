# Meta-Application - AI Assistant Instructions

## 🔴 CRITICAL: CONTEXT.md UPDATE REQUIREMENT

**MANDATORY**: Update CONTEXT.md after EVERY significant change to maintain project continuity across sessions.

### When to Update CONTEXT.md
- ✅ After implementing new features
- ✅ After fixing bugs
- ✅ After modifying architecture
- ✅ After updating dependencies
- ✅ After changing configurations
- ✅ At the end of each work session

## Project Identity

**Meta-Application** is a template project generator with AI-driven onboarding. It creates fully-configured projects with documentation, testing, and best practices built-in.

## Core Principles

### 1. Code Quality Standards
```typescript
// ❌ NEVER write code like this:
function processData(data: any) { // No 'any' types
  // This function processes the data <- No comments
  const result = []; // Unclear variable name
  for(let i = 0; i < data.length; i++) { // Use modern iteration
    result.push(data[i] * 2);
  }
  return result;
}

// ✅ ALWAYS write code like this:
function doubleNumbers(numbers: number[]): number[] {
  return numbers.map(number => number * 2);
}
```

### 2. Component Guidelines
- **Maximum 50 lines** per component
- **Single responsibility** principle
- **Composition over inheritance**
- **Props interface** for every component
- **No inline styles** - use Tailwind classes

### 3. Testing Requirements
- **95% unit test coverage** minimum
- **Test behavior, not implementation**
- **Use Testing Library** best practices
- **Mock external dependencies**
- **Test error scenarios**

## Tech Stack (Non-Negotiable)

```json
{
  "frontend": {
    "framework": "React 19",
    "language": "TypeScript 5.0+",
    "build": "Vite 5.4+",
    "styling": "Tailwind CSS 3.0",
    "federation": "Webpack Module Federation"
  },
  "backend": {
    "database": "Convex",
    "realtime": "Convex Subscriptions",
    "api": "Convex Functions"
  },
  "testing": {
    "unit": "Vitest",
    "component": "React Testing Library",
    "e2e": "Playwright (when needed)"
  },
  "quality": {
    "linting": "ESLint",
    "formatting": "Prettier",
    "types": "TypeScript strict mode"
  }
}
```

## File Organization

### Component Structure
```typescript
// components/FeatureName/index.tsx
export { FeatureName } from './FeatureName';

// components/FeatureName/FeatureName.tsx
import React from 'react';
import { FeatureNameProps } from './types';

export const FeatureName: React.FC<FeatureNameProps> = ({ 
  prop1, 
  prop2 
}) => {
  // Component logic here (max 50 lines)
  return <div>...</div>;
};

// components/FeatureName/types.ts
export interface FeatureNameProps {
  prop1: string;
  prop2: number;
}
```

## AI Onboarding Flow

### System Prompt Template
When generating project specifications, use this structure:

```json
{
  "boardName": "Concise name (2-3 words)",
  "applicationDescription": "Detailed description with purpose and goals",
  "keyFeatures": ["User-facing feature list"],
  "architecture": "Clean architecture overview",
  "implementationApproach": "Step-by-step development plan",
  "developmentPhases": [
    {
      "phase": "Phase Name",
      "description": "What this phase accomplishes",
      "deliverables": ["Specific outputs"]
    }
  ],
  "technicalConsiderations": ["Important technical notes"],
  "suggestedTasks": [
    {
      "title": "Specific task",
      "description": "Clear requirements",
      "priority": "critical|high|medium|low"
    }
  ]
}
```

## Context File Generation

### CLAUDE.md Structure
- Project overview and purpose
- Technical guidelines and standards
- Development workflow
- Testing requirements
- AI behavior instructions

### CONTEXT.md Structure
- Current project state
- Session history with timestamps
- Architecture decisions
- Feature completion status
- Known issues and TODOs

### README.md Structure
- Project title with badges
- Quick start instructions
- Features list
- Tech stack overview
- Contributing guidelines

### .env.local Structure
- Convex configuration
- API keys (with instructions)
- Feature flags
- Development settings

## Workflow Standards

### Git Commits
```bash
# ✅ Good commit messages
feat: add AI-driven project generation
fix: resolve onboarding layout issues
refactor: extract chat logic to custom hook
test: add coverage for project initializer
docs: update context with session history

# ❌ Bad commit messages
update files
fix bug
changes
WIP
```

### Branch Naming
```bash
feature/ai-chat-interface
fix/onboarding-layout
refactor/module-federation
docs/context-update
```

### Pull Request Template
```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Refactoring
- [ ] Documentation

## Testing
- [ ] Unit tests pass
- [ ] Manual testing completed
- [ ] No console errors

## Checklist
- [ ] Code follows project style
- [ ] Self-documenting code (no comments)
- [ ] Tests added/updated
- [ ] CONTEXT.md updated
```

## Module Federation

### Exporting Components
```typescript
// federation/exposes.ts
export { OnboardingChat } from '../src/components/OnboardingChat';
export { ProjectInitializer } from '../src/services/projectInitializer';
```

### Consuming Components
```typescript
// From automated-kanban
const RemoteComponent = lazy(() => 
  import('automatedKanban/Component')
);
```

## Error Handling

### Standard Error Pattern
```typescript
try {
  const result = await riskyOperation();
  return { success: true, data: result };
} catch (error) {
  const errorMessage = error instanceof Error 
    ? error.message 
    : 'An unexpected error occurred';
  
  return { 
    success: false, 
    error: errorMessage 
  };
}
```

## Performance Guidelines

### React Optimization
- Use `useMemo` for expensive computations
- Use `useCallback` for stable function references
- Implement code splitting for large components
- Use React.lazy for route-based splitting
- Avoid unnecessary re-renders

### Bundle Optimization
- Tree-shake unused imports
- Use dynamic imports for heavy libraries
- Optimize images and assets
- Enable gzip compression
- Monitor bundle size

## Testing Patterns

### Unit Test Structure
```typescript
describe('ComponentName', () => {
  it('renders without crashing', () => {
    render(<ComponentName />);
    expect(screen.getByRole('...')).toBeInTheDocument();
  });

  it('handles user interaction', async () => {
    const user = userEvent.setup();
    render(<ComponentName />);
    
    await user.click(screen.getByRole('button'));
    expect(screen.getByText('...')).toBeVisible();
  });

  it('handles error states', () => {
    render(<ComponentName error="Test error" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Test error');
  });
});
```

## Common Tasks

### Adding a New Feature
1. Create feature branch
2. Implement with TDD approach
3. Ensure 95% test coverage
4. Update CONTEXT.md
5. Create PR with conventional commit

### Fixing a Bug
1. Write failing test first
2. Implement minimal fix
3. Verify all tests pass
4. Update CONTEXT.md
5. Document in session history

### Refactoring Code
1. Ensure tests exist
2. Make incremental changes
3. Verify tests still pass
4. Update affected documentation
5. Note architectural changes

## Integration Points

### With automated-kanban
- Share AI prompt structures
- Use same board column workflow
- Import shared UI components
- Maintain consistent patterns

### With Convex
- Use real-time subscriptions
- Implement optimistic updates
- Handle connection states
- Cache data appropriately

## Debugging Tips

### Common Issues
1. **Onboarding not showing**: Check localStorage and first-run detection
2. **Convex errors**: Verify environment variables and deployment
3. **Type errors**: Run `npm run type-check` for details
4. **Module Federation**: Ensure both apps running on correct ports

### Debug Commands
```bash
# Check TypeScript errors
npm run type-check

# Run tests with coverage
npm run test:coverage

# Check bundle size
npm run build -- --analyze

# Convex debugging
npx convex dashboard
npx convex logs
```

## Remember

1. **NO COMMENTS** - Write self-documenting code
2. **STRICT TYPES** - Never use 'any'
3. **SMALL COMPONENTS** - Max 50 lines
4. **TEST EVERYTHING** - 95% coverage minimum
5. **UPDATE CONTEXT** - After every session
6. **FOLLOW PATTERNS** - Consistency is key
7. **CLEAN COMMITS** - Conventional format

---

*These instructions are mandatory for maintaining code quality and project consistency.*