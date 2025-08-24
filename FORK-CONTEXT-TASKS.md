# Fork Context Transformation Tasks

## Problem Statement
When developers fork the meta-application template, they inherit CLAUDE.md and CONTEXT.md files that contain meta-application's development history and instructions. This confuses AI agents who read these files, as they get instructions about developing the template itself rather than the new project being created.

## Solution
Transform the context files during the onboarding process to be specific to the new project being created, following the patterns established in automated-kanban.

## Required Tasks

### FORK-CONTEXT-001: Create Template CLAUDE.md for Forked Projects
**Priority**: Critical  
**Estimated Time**: 3 hours

**Problem**: CLAUDE.md contains meta-application development history instead of project-specific instructions.

**Implementation**:
1. Create a template CLAUDE.md with placeholders for:
   - {{PROJECT_NAME}}
   - {{PROJECT_DESCRIPTION}}
   - {{KEY_FEATURES}}
   - {{TECH_STACK}}
   - {{ARCHITECTURE}}
2. Include all automated-kanban workflow instructions:
   - CONTEXT.md update requirements (CRITICAL)
   - Git workflow for task development
   - Task execution workflow
   - Column restrictions
   - Task naming conventions
3. Reference .agent/instructions files
4. Add project-specific sections from onboarding data

**Acceptance Criteria**:
- Template includes all automated-kanban workflow patterns
- CONTEXT.md update requirement prominently displayed
- Placeholders for all project-specific data
- Clear task execution instructions

---

### FORK-CONTEXT-002: Create Template CONTEXT.md for Forked Projects
**Priority**: Critical  
**Estimated Time**: 2 hours

**Problem**: CONTEXT.md contains meta-application's development history.

**Implementation**:
1. Create clean CONTEXT.md template with sections:
   - Project Overview (from onboarding)
   - Current State (initial)
   - Tech Stack
   - Architecture
   - Key Features
   - Session History (empty, ready for entries)
2. Populate with ProjectPlan data:
   - Board name and description
   - Key features list
   - Architecture overview
   - Initial task list
3. Include development workflow section
4. Add metrics section (0 tasks completed initially)

**Acceptance Criteria**:
- Clean initialization without meta-application history
- All project data from onboarding included
- Initial task list documented
- Ready for session history entries

---

### FORK-CONTEXT-003: Copy .agent/instructions from automated-kanban
**Priority**: High  
**Estimated Time**: 1 hour

**Problem**: Forked projects need the .agent/instructions folder for AI workflow consistency.

**Implementation**:
1. Copy entire .agent/instructions folder from automated-kanban to meta-application
2. Ensure all files are included:
   - task-execution-workflow.md
   - git-task-workflow-summary.md
   - critical-column-restrictions.md
   - frontend.md, backend.md, unit-testing.md
   - All other instruction files
3. Update CLAUDE.md template to reference these files correctly
4. Add to git repository

**Acceptance Criteria**:
- All instruction files present in meta-application
- Files committed to repository
- CLAUDE.md correctly references all files

---

### FORK-CONTEXT-004: Update ProjectInitializer to Generate Context Files
**Priority**: Critical  
**Estimated Time**: 4 hours

**Problem**: ProjectInitializer doesn't replace existing context files with project-specific versions.

**Implementation**:
1. Modify `src/services/projectInitializer.ts`:
   - Load CLAUDE.md and CONTEXT.md templates
   - Create template population function
   - Replace placeholders with ProjectPlan data
2. Replace existing files during onboarding:
   - Backup old files (optional)
   - Write new project-specific files
   - Include suggested tasks in CONTEXT.md
3. Add task list formatting:
   - Show task IDs, titles, and priorities
   - Group by column/status
4. Include board structure in context

**Code Changes**:
```typescript
// In projectInitializer.ts
private generateClaudeMd(projectPlan: ProjectPlan): string {
  const template = this.loadTemplate('CLAUDE.md.template');
  return this.populateTemplate(template, {
    PROJECT_NAME: projectPlan.boardName,
    PROJECT_DESCRIPTION: projectPlan.applicationDescription,
    KEY_FEATURES: projectPlan.keyFeatures.join('\n- '),
    TECH_STACK: projectPlan.techStack.join(', '),
    ARCHITECTURE: projectPlan.architecture
  });
}

private generateContextMd(projectPlan: ProjectPlan): string {
  const template = this.loadTemplate('CONTEXT.md.template');
  return this.populateTemplate(template, {
    // Project data
    // Initial task list
    // Session history (empty)
  });
}
```

**Acceptance Criteria**:
- Templates successfully populated
- Existing files replaced
- All project data included
- Files saved to project root

---

### FORK-CONTEXT-005: Add Fork Detection Logic
**Priority**: High  
**Estimated Time**: 3 hours

**Problem**: Need to detect fresh forks and prepare for context regeneration.

**Implementation**:
1. Create fork detection service:
   - Check git remote URL
   - Compare with meta-application repository
   - Detect if this is first run after fork
2. On fresh fork detection:
   - Create placeholder CLAUDE.md
   - Create placeholder CONTEXT.md
   - Set flag for context regeneration
3. Integrate with FirstRunDetector:
   - Check fork status
   - Trigger appropriate flow

**Code Location**:
- `src/services/forkDetection.ts` (new)
- `src/hooks/useFirstRun.ts` (modify)
- `src/components/OnboardingChat/index.tsx` (modify)

**Acceptance Criteria**:
- Correctly detects fresh fork
- Replaces files with placeholders
- Triggers regeneration during onboarding

---

### FORK-CONTEXT-006: Create README.md Generator
**Priority**: Medium  
**Estimated Time**: 2 hours

**Problem**: README.md describes the template, not the actual project.

**Implementation**:
1. Create README.md template with sections:
   - Project title and description
   - Features (from ProjectPlan)
   - Tech stack badges
   - Getting started
   - Development workflow
   - Contributing guidelines
2. Populate during onboarding
3. Replace existing README.md

**Acceptance Criteria**:
- README describes actual project
- Professional formatting
- All key features included
- Development instructions clear

---

## Implementation Order
1. **FORK-CONTEXT-003**: Copy .agent/instructions (prerequisite)
2. **FORK-CONTEXT-001**: Create CLAUDE.md template
3. **FORK-CONTEXT-002**: Create CONTEXT.md template
4. **FORK-CONTEXT-004**: Update ProjectInitializer
5. **FORK-CONTEXT-005**: Add fork detection
6. **FORK-CONTEXT-006**: Create README generator

## Success Metrics
- [ ] Forked repository starts with clean context
- [ ] AI agents understand the new project, not the template
- [ ] All automated-kanban workflows available
- [ ] Context files automatically generated during onboarding
- [ ] No meta-application history in forked projects

## Testing Plan
1. Fork meta-application to new repository
2. Run through onboarding flow
3. Verify context files are project-specific
4. Test with AI agent to ensure proper understanding
5. Verify all workflows function correctly