import { FC, useState } from 'react';
import { useMutation } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import { Id } from '../../../convex/_generated/dataModel';
import { Button } from "../../lib/ui-lib";

interface TaskContextMenuProps {
  taskId: Id<'tasks'>;
  taskName: string;
  position: { x: number; y: number };
  onClose: () => void;
}

export const TaskContextMenu: FC<TaskContextMenuProps> = ({
  taskId,
  taskName,
  position,
  onClose
}) => {
  const [showDeprecateDialog, setShowDeprecateDialog] = useState(false);
  const [deprecationReason, setDeprecationReason] = useState('');
  const markAsDeprecated = useMutation(api.taskDeprecation.markTaskAsDeprecated);
  
  const handleDeprecate = async () => {
    if (!deprecationReason.trim()) {
      alert('Please provide a reason for deprecation');
      return;
    }
    
    try {
      await markAsDeprecated({
        taskId,
        reason: deprecationReason,
        deprecatedBy: 'user'
      });
      onClose();
    } catch (error) {
      console.error('Failed to deprecate task:', error);
    }
  };
  
  if (showDeprecateDialog) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 max-w-md w-full">
          <h3 className="text-lg font-semibold mb-2">Deprecate Task</h3>
          <p className="text-sm text-gray-600 mb-4">
            Deprecating: {taskName}
          </p>
          <textarea
            className="w-full border rounded-lg p-2 text-sm h-24"
            placeholder="Please provide a reason for deprecation..."
            value={deprecationReason}
            onChange={(e) => setDeprecationReason(e.target.value)}
            autoFocus
          />
          <div className="flex justify-end gap-2 mt-4">
            <Button
              onClick={() => {
                setShowDeprecateDialog(false);
                onClose();
              }}
              variant="outline"
              className="px-4 py-2"
            >
              Cancel
            </Button>
            <Button
              onClick={handleDeprecate}
              variant="destructive"
              className="px-4 py-2"
            >
              Deprecate Task
            </Button>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <>
      <div
        className="fixed inset-0 z-40"
        onClick={onClose}
      />
      <div
        className="fixed bg-white rounded-lg shadow-lg border z-50 py-1"
        style={{ top: position.y, left: position.x }}
      >
        <Button
          onClick={() => setShowDeprecateDialog(true)}
          variant="ghost"
          className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 text-red-600 justify-start"
        >
          🗑️ Deprecate Task
        </Button>
      </div>
    </>
  );
};