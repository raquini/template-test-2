# Meta-Application Template - Complete Testing Guide

## Prerequisites Setup

### 1. Start Both Applications

**Terminal 1: Automated Kanban (Module Federation Remote)**
```bash
cd /Users/raquini/Documents/projects/automated-kanban
npm run build  # Build first if not already built
npx vite preview --port 5174  # MUST use preview, not dev
```

**Terminal 2: Meta-Application (Main App)**
```bash
cd /Users/raquini/Documents/projects/meta-application
npm run dev  # Runs on port 3000
```

### 2. Open Browser
- Navigate to http://localhost:3000
- Open DevTools (F12) for debugging if needed

---

## Testing the Complete Flow

### Step 1: Simulate Fresh Fork (First-Run Detection)

#### Clear Existing Data
1. Open browser DevTools (F12)
2. Go to: Application → Local Storage → http://localhost:3000
3. Clear all entries, especially:
   - `onboarding-completed`
   - `meta-app-onboarding-state`
   - Any `project-*` keys
   - `anthropic-api-key` (if you want to test API key setup)

4. **Refresh the page** (Cmd+R or Ctrl+R)

#### ✅ Expected Result
- Onboarding flow should start automatically
- You should see the Welcome screen

---

### Step 2: Welcome Screen

#### What to Check
- Title: "Welcome to Your New Project!"
- Four feature cards displayed
- "Get Started" button visible

#### Test State Persistence
1. **Don't click anything yet**
2. Refresh the page (F5)
3. Welcome screen should still be displayed (state persisted)

#### Proceed
- Click **"Get Started"** button

---

### Step 3: Project Description

#### Fill the Form

**Required Fields:**
- **Project Name**: `My Test Application`
- **Description**: `A test application to validate the meta-application template features`

**Optional Fields:**
- **Project Type**: Click `Web Application`
- **Tech Stack**: Select `React`, `TypeScript`, `Node.js`, `Tailwind CSS`
- **Team Size**: Select `Small Team (2-5)`
- **Timeline**: Enter `3 months`

#### Test Validation
1. Clear the Project Name field
2. Try clicking "Continue"
3. Should show: "Project name is required"
4. Fill it back in

#### Test State Persistence
1. Fill all fields
2. **Refresh the page**
3. All fields should retain their values
4. Progress indicator should show Step 2 active

#### Proceed
- Click **"Continue"** button

---

### Step 4: Board Creation (AI Integration)

This step has two possible paths:

#### Path A: With AI (Anthropic API Key)

##### If No API Key Set:
1. You'll see "API Key Required" message
2. Enter your Anthropic API key: `sk-ant-api...`
3. Click **"Save API Key"**
4. Page will reload with AI interface

##### AI Board Creation:
1. AI chat interface should appear
2. Your project context is pre-loaded
3. Describe additional requirements or click generate
4. Review the proposed board structure
5. Click create when satisfied

#### Path B: Manual Creation (No API Key)

1. You'll see project summary
2. Board structure preview (6 columns)
3. Click **"Create Board Manually"**
4. Loading spinner appears
5. Proceeds to completion

#### Test Error Recovery
- If board creation fails, error message should appear
- Should offer retry option

---

### Step 5: Setup Complete & Project Initialization

#### What to Check

1. **Success Message**: "All Set! 🎉"
2. **Project Name**: Shows your entered project name

3. **Creation Status List**:
   - ✅ Kanban Board - "Your customized board with 6 workflow columns"
   - ✅ Project Configuration - "Settings saved and ready for development"
   - ⏳/✅ Context Files - Watch this change from spinning to checkmark
   - ✅ Development Environment - "Ready for immediate use"

4. **Context Files Status**:
   - Initially: "Generating project files..." with spinner
   - After ~1 second: "Generated CLAUDE.md, CONTEXT.md, README.md, .env.local" with checkmark

#### Proceed
- Click **"Go to Dashboard"** button

---

### Step 6: Main Application

#### Initial View
- Sidebar on left (collapsible)
- Header with project title
- Tab interface below header

#### Test Kanban Board Tab (Default)
1. Should be selected by default
2. **Check for**:
   - Board loads via Module Federation
   - 6 columns visible
   - Any existing tasks display
   - Drag and drop functionality

3. **If Error**: "Failed to Load Kanban Board"
   - Check automated-kanban is running on port 5174
   - Click "Reload Page"

#### Test Project Files Tab
1. Click **"Project Files"** tab
2. **Should display**:
   - Left sidebar with 4 files:
     - CLAUDE.md
     - CONTEXT.md
     - README.md
     - .env.local

3. **Test Each File**:
   - Click filename to view content
   - Verify it contains your project information
   - Check syntax highlighting

4. **Test File Operations**:
   - **Copy Button**: Click and verify "Copied!" message
   - **Download Button**: Click and verify file downloads
   - **Download All Files**: Click and verify 4 files download

#### Test Application Preview Tab
- Click **"Application Preview"** tab
- Should show "Coming Soon" placeholder

---

## Error Handling Tests

### Test 1: Module Federation Failure

1. **Stop automated-kanban** (Ctrl+C in Terminal 1)
2. **Refresh** meta-application
3. **In Kanban tab**, you should see:
   - Error boundary message
   - "Failed to Load Kanban Board"
   - "Reload Page" button

4. **Recovery**:
   - Restart automated-kanban (`npx vite preview --port 5174`)
   - Click "Reload Page"
   - Board should load

### Test 2: Persistence During Crash

1. **During Step 2 (Project Description)**:
   - Fill in all fields
   - Kill the browser tab (not just close)
   - Open new tab to http://localhost:3000

2. **Expected**:
   - Returns to Project Description step
   - All fields still filled
   - Can continue where left off

### Test 3: Error Boundary Recovery

1. **If any error occurs**, you should see:
   - Red error icon
   - "Integration Error" title
   - Error details
   - Three recovery options:
     - "Try Again" - Retry the operation
     - "Clear All Data & Restart" - Full reset
     - "Restart Onboarding" - Just restart onboarding

2. **Test each option** to verify they work

---

## Verification Checklist

### Core Features
- [ ] Fresh fork detection triggers onboarding
- [ ] All 4 onboarding steps complete successfully
- [ ] Project information is preserved through all steps
- [ ] Board gets created (AI or manual)
- [ ] Context files are generated with correct content
- [ ] Main application loads after setup

### State Management
- [ ] Onboarding progress persists on page refresh
- [ ] Form data preserved during navigation
- [ ] Files remain in localStorage after generation
- [ ] Theme and sidebar preferences persist

### Error Handling
- [ ] Error boundary catches failures
- [ ] Recovery options work correctly
- [ ] Module Federation errors handled gracefully
- [ ] Form validation shows appropriate messages

### File Operations
- [ ] All 4 files viewable in Project Files tab
- [ ] Copy to clipboard works for each file
- [ ] Individual file download works
- [ ] Download all files works
- [ ] File content includes project-specific data

### Integration Points
- [ ] Module Federation loads Kanban board
- [ ] AI board creation works (if API key available)
- [ ] Manual fallback works without API key
- [ ] Convex connection established

---

## Common Issues & Solutions

### Issue: "Failed to fetch dynamically imported module"
**Solution**: 
- Ensure automated-kanban is running with `vite preview` not `vite dev`
- Verify it's on port 5174
- Check browser console for specific error

### Issue: Onboarding doesn't start
**Solution**:
- Clear all localStorage
- Check browser console for errors
- Verify Convex is connected

### Issue: AI board creation fails immediately
**Solution**:
- Check API key format (should start with `sk-ant-api`)
- Verify network connection
- Check browser Network tab for API errors
- Use manual creation as fallback

### Issue: Project Files tab is empty
**Solution**:
- Must complete onboarding first
- Check localStorage has `project-claude-md`, etc.
- Try "Clear All Data & Restart"

### Issue: Board doesn't load in Kanban tab
**Solution**:
- Verify automated-kanban is running on port 5174
- Check no other process is using that port
- Try rebuilding automated-kanban: `npm run build`

---

## Testing Shortcuts

### Quick Reset
```javascript
// Run in browser console to clear everything
localStorage.clear(); location.reload();
```

### Check Stored Files
```javascript
// Run in browser console to see generated files
['project-claude-md', 'project-context-md', 'project-readme-md', 'project-env-local']
  .forEach(key => console.log(key, localStorage.getItem(key)?.substring(0, 100)));
```

### Verify Module Federation
```javascript
// Check if remote is accessible
fetch('http://localhost:5174/assets/remoteEntry.js')
  .then(r => console.log('Remote OK:', r.ok))
  .catch(e => console.error('Remote Failed:', e));
```

---

## Support

If you encounter issues not covered here:
1. Check browser console for errors
2. Check network tab for failed requests
3. Verify both applications are running
4. Create an issue at: https://github.com/raquini/meta-application/issues

---

*Last Updated: Testing guide for Tasks 105-110 implementation*