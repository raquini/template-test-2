import { FC, ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BoardSelector } from './BoardSelector';

interface LayoutProps {
  children: ReactNode;
}

export const Layout: FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  const isBoardsPage = location.pathname === '/boards';
  const isBoardView = location.pathname.startsWith('/board/');

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/" className="flex items-center gap-2">
                <h1 className="text-2xl font-bold text-gray-900">
                  Automated Kanban
                </h1>
              </Link>
              <nav className="flex items-center gap-2">
                {!isHomePage && !isBoardsPage && (
                  <>
                    <span className="text-gray-400">/</span>
                    <Link 
                      to="/boards" 
                      className="text-gray-600 hover:text-gray-900 transition-colors"
                    >
                      All Boards
                    </Link>
                  </>
                )}
                {isBoardView && (
                  <>
                    <span className="text-gray-400">/</span>
                    <BoardSelector />
                  </>
                )}
              </nav>
            </div>
            <div className="text-sm text-gray-600">
              AI-Friendly Task Management System
            </div>
          </div>
        </div>
      </header>
      <main className="flex-1">
        {children}
      </main>
    </div>
  );
};