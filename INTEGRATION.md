# Meta-Application Template Integration

## End-to-End Flow

### 1. Fresh Fork Detection
- **Component**: `FirstRunDetector`
- **Checks**: No existing boards in Convex
- **Trigger**: Displays onboarding flow on fresh installation

### 2. Onboarding Flow
- **Component**: `OnboardingFlow`
- **Features**:
  - State persistence across page refreshes
  - Multi-step wizard navigation
  - Form validation and error handling
  
#### Step 1: Welcome
- Introduction to the meta-application
- Sets expectations for the setup process

#### Step 2: Project Description
- Collects project metadata:
  - Name, description, type
  - Tech stack selection
  - Team size and timeline
- Validates required fields

#### Step 3: Board Creation
- **AI Integration** (if API key configured):
  - Uses `AIBoardCreationWrapper`
  - Lazy loads remote components via Module Federation
  - Falls back to manual creation on error
- **Manual Creation**: Creates standard board structure

#### Step 4: Setup Complete
- **Project Initialization**:
  - Generates CLAUDE.md (AI instructions)
  - Generates CONTEXT.md (project documentation)
  - Generates README.md (setup guide)
  - Generates .env.local (configuration template)
- Displays success message with generated files

### 3. Main Application
- **Component**: `TabInterface`
- **Features**:
  - Kanban board (via Module Federation)
  - Project Files viewer
  - Application preview (placeholder)

## Integration Points

### Module Federation
- **Host**: meta-application (port 3000)
- **Remote**: automated-kanban (port 5174)
- **Shared Components**:
  - KanbanBoard
  - AIBoardCreation
  - BoardCreationModal

### State Management
- **localStorage Keys**:
  - `onboarding-completed`: First run completion flag
  - `meta-app-onboarding-state`: Onboarding progress persistence
  - `anthropic-api-key`: AI API key storage
  - `project-*`: Generated project files
  - `meta-app-errors`: Error history for debugging

### Error Handling
- **IntegrationErrorBoundary**: Top-level error catching
- **Recovery Options**:
  - Retry failed operation
  - Clear all data and restart
  - Restart onboarding only
- **Error Logging**: Stores last 10 errors in localStorage

## Testing Checklist

### Happy Path
- [ ] Fresh fork detected correctly
- [ ] Onboarding flow completes all steps
- [ ] Project information saved properly
- [ ] Board created (AI or manual)
- [ ] Context files generated
- [ ] Main application loads
- [ ] Kanban board displays
- [ ] Project files viewable

### Error Recovery
- [ ] Network failure during board creation
- [ ] Missing API key for AI features
- [ ] Module Federation loading failure
- [ ] Convex connection issues
- [ ] Invalid form data handling
- [ ] Browser refresh during onboarding

### Performance
- [ ] Lazy loading of remote components
- [ ] State persistence efficiency
- [ ] Error boundary performance impact
- [ ] File generation speed

## Known Issues & Solutions

### Issue: Module Federation Remote Not Loading
**Solution**: Ensure automated-kanban is running with `vite preview` on port 5174

### Issue: Onboarding State Lost on Refresh
**Solution**: State now persisted to localStorage with 24-hour expiry

### Issue: AI Board Creation Fails Silently
**Solution**: Added comprehensive error handling with fallback to manual creation

### Issue: Generated Files Not Accessible
**Solution**: Files stored in localStorage, viewable in Project Files tab

## Future Enhancements

1. **Telemetry & Analytics**
   - Track onboarding completion rates
   - Monitor error frequencies
   - Measure feature usage

2. **Enhanced State Management**
   - Consider Redux or Zustand for complex state
   - Add undo/redo capabilities

3. **Progressive Enhancement**
   - Offline support with service workers
   - PWA capabilities

4. **Testing Coverage**
   - Unit tests for all components
   - Integration tests for critical paths
   - E2E tests with Playwright/Cypress