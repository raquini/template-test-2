import { useState, useEffect, useCallback } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import { TabInterface } from './components/TabInterface';
import { MobileNav } from './components/MobileNav';
import { FirstRunDetector } from './components/FirstRunDetector';
import { IntegrationErrorBoundary } from './components/IntegrationErrorBoundary';
import { SetupErrorBoundary } from './components/SetupErrorBoundary';
import { NoBoardMessage } from './components/NoBoardMessage';
import { BoardView } from './pages/BoardView';
import { Settings } from './pages/Settings';
import { SetupWizard } from './components/SetupWizard';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useSetupDetection } from './hooks/useSetupDetection';
import { configurationStorage } from './services/configurationStorage';
// Import fork utilities to make them available in console
import './utils/forkUtils';

function App() {
  // Get boardId from localStorage, fallback to empty string if not set
  const [boardId] = useLocalStorage('currentBoardId', '');
  const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('meta-app-theme', 'light');
  const [sidebarCollapsed, setSidebarCollapsed] = useLocalStorage('meta-app-sidebar', false);
  const [setupCompleted, setSetupCompleted] = useState(false);
  const navigate = useNavigate();
  const { isLoading, needsSetup, isConfigured } = useSetupDetection();
  
  // Get Convex URL from configuration storage or environment
  const getConvexUrl = useCallback(() => {
    const config = configurationStorage.getConfiguration();
    return config.convexUrl || import.meta.env.VITE_CONVEX_URL || 'https://glowing-turtle-300.convex.cloud';
  }, []);
  
  const convexUrl = getConvexUrl();

  // Apply theme
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);
  
  // Handle setup completion
  const handleSetupComplete = useCallback(() => {
    setSetupCompleted(true);
    // Mark setup as completed but don't set first-run as completed yet
    // This allows the onboarding flow to run after setup
    localStorage.setItem('meta-app-setup-completed', 'true');
    
    // Navigate to the main route which will show the onboarding
    navigate('/');
  }, [navigate]);
  
  // Check if user wants to skip setup detection
  const skipDetection = localStorage.getItem('skip-setup-detection') === 'true';

  // Show loading state while detecting setup (unless skipped)
  if (isLoading && !skipDetection && !setupCompleted) {
    return (
      <SetupErrorBoundary>
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Checking configuration...</p>
            <p className="mt-2 text-xs text-gray-500">This may take a few moments</p>
          </div>
        </div>
      </SetupErrorBoundary>
    );
  }

  // Show setup wizard if configuration is needed (unless skipped or completed)
  if (needsSetup && !isConfigured && !skipDetection && !setupCompleted) {
    return (
      <SetupErrorBoundary>
        <SetupWizard onComplete={handleSetupComplete} />
      </SetupErrorBoundary>
    );
  }

  return (
    <IntegrationErrorBoundary>
      <Routes>
        <Route path="/setup" element={
          <SetupErrorBoundary>
            <SetupWizard onComplete={() => navigate('/')} />
          </SetupErrorBoundary>
        } />
        <Route path="/settings" element={<Settings />} />
        <Route path="/board/:id" element={<BoardView />} />
        <Route path="/" element={
          <FirstRunDetector>
            <div className="h-screen flex bg-gray-50">
              {/* Sidebar - Hidden on mobile */}
              <aside className={`${sidebarCollapsed ? 'w-16' : 'w-64'} bg-white border-r transition-all duration-300 flex-col hidden md:flex`}>
                <div className="p-4 border-b">
                  <div className="flex items-center justify-between">
                    {!sidebarCollapsed && (
                      <h1 className="text-lg font-bold text-gray-900">Meta Builder</h1>
                    )}
                    <button
                      onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                      className="p-1.5 hover:bg-gray-100 rounded-md"
                      title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {sidebarCollapsed ? (
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                        ) : (
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
                        )}
                      </svg>
                    </button>
                  </div>
                </div>

                <nav className="flex-1 p-4">
                  <ul className="space-y-2">
                    <li>
                      <Link 
                        to="/" 
                        className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-900 bg-blue-50 rounded-md"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                        </svg>
                        {!sidebarCollapsed && <span>Dashboard</span>}
                      </Link>
                    </li>
                    <li>
                      <button 
                        onClick={() => {
                          if (boardId && boardId !== '') {
                            navigate(`/board/${boardId}`);
                          } else {
                            // If no board, trigger onboarding
                            localStorage.removeItem('meta-app-first-run-completed');
                            window.location.reload();
                          }
                        }}
                        className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-md"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                        </svg>
                        {!sidebarCollapsed && <span>Current Board</span>}
                      </button>
                    </li>
                    <li>
                      <button 
                        onClick={() => navigate('/settings')}
                        className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-md"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                        </svg>
                        {!sidebarCollapsed && <span>Settings</span>}
                      </button>
                    </li>
                  </ul>
                </nav>

                <div className="p-4 border-t">
                  <button
                    onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                    className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-md"
                    title="Toggle theme"
                  >
                    {theme === 'light' ? (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                    )}
                    {!sidebarCollapsed && <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>}
                  </button>
                </div>
              </aside>

              {/* Main Content */}
              <div className="flex-1 flex flex-col">
                {/* Header */}
                <header className="bg-white border-b px-4 md:px-6 py-3 md:py-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <MobileNav 
                      sidebarCollapsed={sidebarCollapsed}
                      setSidebarCollapsed={setSidebarCollapsed}
                      theme={theme}
                      setTheme={setTheme}
                    />
                    <div>
                      <h1 className="text-lg md:text-2xl font-bold text-gray-900">Meta Application Builder</h1>
                      <p className="text-xs md:text-sm text-gray-600 mt-0.5 md:mt-1 hidden sm:block">Build applications with integrated task management</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 md:gap-4">
                    <button className="p-2 hover:bg-gray-100 rounded-md" title="Notifications">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                      </svg>
                    </button>
                    <button className="p-2 hover:bg-gray-100 rounded-md hidden sm:block" title="Help">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </button>
                    <div className="w-7 h-7 md:w-8 md:h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full"></div>
                  </div>
                </header>

                {/* Tab Interface or No Board Message */}
                {boardId && boardId !== '' ? (
                  <TabInterface boardId={boardId} convexUrl={convexUrl} />
                ) : (
                  <NoBoardMessage />
                )}
              </div>
            </div>
          </FirstRunDetector>
        } />
      </Routes>
    </IntegrationErrorBoundary>
  );
}

export default App;