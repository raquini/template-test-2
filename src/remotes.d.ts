declare module 'automatedKanban/KanbanBoard' {
  export interface KanbanBoardProps {
    boardId: string;
    convexUrl: string;
    onTaskClick?: (taskId: string) => void;
  }
  
  const KanbanBoard: React.FC<KanbanBoardProps>;
  export default KanbanBoard;
}

declare module 'automatedKanban/ConvexClientProvider' {
  export interface ConvexClientProviderProps {
    children: React.ReactNode;
  }
  
  const ConvexClientProvider: React.FC<ConvexClientProviderProps>;
  export default ConvexClientProvider;
}

declare module 'automatedKanban/BoardLayout' {
  export interface BoardLayoutProps {
    boardId: string;
  }
  
  const BoardLayout: React.FC<BoardLayoutProps>;
  export default BoardLayout;
}