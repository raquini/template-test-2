import { FC } from 'react';
import { TabbedTaskDetail } from '../TabbedTaskDetail';
import { Button } from "../../lib/ui-lib";

interface ModalContentProps {
  task: any;
  onClose: () => void;
  modalRef: React.RefObject<HTMLDivElement>;
}

export const ModalContent: FC<ModalContentProps> = ({ task, onClose, modalRef }) => {
  return (
    <div
      ref={modalRef}
      className="flex flex-col h-full overflow-hidden bg-white"
    >
      <div className="flex items-center justify-between px-6 py-4 border-b flex-shrink-0 bg-white">
        <h2 className="text-xl font-semibold text-gray-900">
          {task.title}
        </h2>
        <Button
          onClick={onClose}
          aria-label="Close modal"
          variant="ghost"
          size="icon"
          className="text-gray-500 hover:text-gray-700 hover:bg-gray-100"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </Button>
      </div>
      
      <div className="flex-1 min-h-0 overflow-y-auto">
        <TabbedTaskDetail task={task} />
      </div>
    </div>
  );
};