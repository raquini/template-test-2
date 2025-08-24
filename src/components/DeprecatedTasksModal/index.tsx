import { FC } from 'react';
import { useQuery } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import { Id } from '../../../convex/_generated/dataModel';
import { DeprecatedTasksHeader } from './DeprecatedTasksHeader';
import { DeprecatedTasksList } from './DeprecatedTasksList';

interface DeprecatedTasksModalProps {
  isOpen: boolean;
  onClose: () => void;
  boardId: Id<'boards'>;
}

export const DeprecatedTasksModal: FC<DeprecatedTasksModalProps> = ({
  isOpen,
  onClose,
  boardId
}) => {
  const deprecatedTasks = useQuery(
    api.taskDeprecation.getDeprecatedTasks,
    { boardId }
  );
  
  if (!isOpen) return null;
  
  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };
  
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-6xl w-full max-h-[90vh] overflow-hidden">
        <DeprecatedTasksHeader onClose={onClose} count={deprecatedTasks?.length || 0} />
        <DeprecatedTasksList 
          tasks={deprecatedTasks || []} 
          formatDate={formatDate}
        />
      </div>
    </div>
  );
};