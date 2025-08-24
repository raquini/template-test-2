/// <reference types="react" />

declare module 'automatedKanban/KanbanBoard' {
  import { FC } from 'react';
  
  export interface KanbanBoardProps {
    boardId: string;
    convexUrl: string;
    onTaskClick?: (taskId: string) => void;
  }
  
  const KanbanBoard: FC<KanbanBoardProps>;
  export default KanbanBoard;
}

declare module 'automatedKanban/BoardLayout' {
  import { FC } from 'react';
  
  export interface BoardLayoutProps {
    boardId: string;
    boardName?: string;
    convexUrl: string;
  }
  
  const BoardLayout: FC<BoardLayoutProps>;
  export default BoardLayout;
}

declare module 'automatedKanban/ConvexClientProvider' {
  import { FC, ReactNode } from 'react';
  
  export interface ConvexClientProviderProps {
    url: string;
    children: ReactNode;
  }
  
  export const ConvexClientProvider: FC<ConvexClientProviderProps>;
  export default ConvexClientProvider;
}