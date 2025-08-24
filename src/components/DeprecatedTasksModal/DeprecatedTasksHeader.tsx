import { FC } from 'react';
import { Button } from "../../lib/ui-lib";

interface DeprecatedTasksHeaderProps {
  onClose: () => void;
  count: number;
}

export const DeprecatedTasksHeader: FC<DeprecatedTasksHeaderProps> = ({
  onClose,
  count
}) => {
  return (
    <div className="p-6 border-b bg-gradient-to-r from-gray-700 to-gray-900 text-white">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Deprecated Tasks</h2>
          <p className="text-sm opacity-90 mt-1">
            {count} {count === 1 ? 'task' : 'tasks'} marked as deprecated
          </p>
        </div>
        <Button
          onClick={onClose}
          variant="ghost"
          size="icon"
          className="text-white hover:bg-white/20 p-2 rounded-lg transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </Button>
      </div>
    </div>
  );
};