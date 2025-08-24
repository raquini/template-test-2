import { FC } from 'react';
import { useQuery } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import { TaskDetailModalProps } from './types';
import { ModalContent } from './ModalContent';
import { 
  Dialog, 
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "../../lib/ui-lib";

export const TaskDetailModal: FC<TaskDetailModalProps> = ({
  isOpen,
  onClose,
  taskId
}) => {
  const task = useQuery(api.tasks.getTaskById, taskId ? { taskId } : 'skip');

  if (!task) return null;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent 
        className="max-w-[70rem] w-full h-[85vh] max-h-[85vh] overflow-hidden p-0 bg-white"
        showCloseButton={false}
      >
        <DialogTitle className="sr-only">
          Task Details - {task.taskId}
        </DialogTitle>
        <DialogDescription className="sr-only">
          View and edit task information, requirements, and implementation details
        </DialogDescription>
        <ModalContent task={task} onClose={onClose} modalRef={null} />
      </DialogContent>
    </Dialog>
  );
};