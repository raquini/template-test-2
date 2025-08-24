import { FC } from 'react';
import { Button } from "../../lib/ui-lib";

interface TaskFormActionsProps {
  onCancel: () => void;
  onSubmit: () => void;
  isLoading?: boolean;
}

export const TaskFormActions: FC<TaskFormActionsProps> = ({ 
  onCancel, 
  onSubmit, 
  isLoading 
}) => {
  return (
    <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
      <Button variant="outline" onClick={onCancel}>
        Cancel
      </Button>
      <Button variant="default" onClick={onSubmit} disabled={isLoading}>
        {isLoading ? 'Creating...' : 'Create Task'}
      </Button>
    </div>
  );
};