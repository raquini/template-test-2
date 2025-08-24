# Meta-Application Testing Commands

## 🧪 Test AI-Driven Onboarding

### Option 1: Using Test Mode (Recommended)
Navigate to:
```
http://localhost:3000?test-onboarding=true
```

This forces the AI onboarding chat to appear regardless of existing boards.

### Option 2: Simulate True Fresh Fork

#### Step 1: Clear Browser Data
Run in browser console:
```javascript
// Clear all localStorage
localStorage.clear();

// Specifically clear onboarding keys
localStorage.removeItem('meta-app-first-run');
localStorage.removeItem('meta-app-first-run-completed');
localStorage.removeItem('meta-app-onboarding-state');
localStorage.removeItem('onboarding-completed');

// Clear project files
localStorage.removeItem('project-claude-md');
localStorage.removeItem('project-context-md');
localStorage.removeItem('project-readme-md');
localStorage.removeItem('project-env-local');

// Reload
location.reload();
```

#### Step 2: Delete Existing Board from Convex (Optional)
If you want to test true fresh fork detection:
```bash
# Delete the Meta Application Board
npx convex run boards:deleteBoard '{"boardId": "j97f51mh0h0ath68h5327nkrc97ntd70"}'
```

## 📋 Quick Testing Checklist

### During Onboarding:
```javascript
// Check onboarding state
console.log('Onboarding State:', localStorage.getItem('meta-app-onboarding-state'));

// Check if marked as completed
console.log('First Run Completed:', localStorage.getItem('meta-app-first-run-completed'));
```

### After Onboarding:
```javascript
// Check generated files
['project-claude-md', 'project-context-md', 'project-readme-md', 'project-env-local']
  .forEach(key => {
    const content = localStorage.getItem(key);
    console.log(key, content ? `✅ Generated (${content.length} chars)` : '❌ Missing');
  });
```

## 🔍 Debug Commands

### Check Module Federation:
```javascript
// Verify remote is accessible
fetch('http://localhost:5176/assets/remoteEntry.js')
  .then(r => console.log('Remote OK:', r.ok))
  .catch(e => console.error('Remote Failed:', e));
```

### Check Convex Connection:
```javascript
// Check if Convex is connected
console.log('Convex URL:', import.meta.env.VITE_CONVEX_URL);
```

### Force Error Boundary:
```javascript
// Test error recovery
throw new Error('Test error boundary');
```

## 🚀 Test Scenarios

### 1. Happy Path
- Navigate to `http://localhost:3000?test-onboarding=true`
- Complete all steps with valid data
- Verify files are generated
- Check main application loads

### 2. Refresh During Onboarding
- Start onboarding
- Fill in Project Description
- Refresh page (F5)
- Verify data is preserved

### 3. API Key Test (AI Board Creation)
- During Board Creation step
- Enter Anthropic API key
- Test AI chat interface
- Verify board creation

### 4. Manual Board Creation
- During Board Creation step
- Click "Create Board Manually"
- Verify immediate board creation

### 5. Error Recovery
- Stop automated-kanban server
- Refresh meta-application
- Verify error boundary appears
- Restart server and test recovery

## 🛠️ Server Management

### Start Both Applications:
```bash
# Terminal 1: Automated Kanban
cd /Users/raquini/Documents/projects/automated-kanban
npx vite preview --port 5176

# Terminal 2: Meta Application
cd /Users/raquini/Documents/projects/meta-application
npm run dev
```

### Check Running Ports:
```bash
# Check what's running on ports
lsof -i :3000  # Meta Application
lsof -i :5176  # Automated Kanban
```