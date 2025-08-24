import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "../../lib/ui-lib";
import { useNewBoardModal } from './useNewBoardModal';
import { BoardFormData, NewBoardModalProps } from './types';
import { NewBoardForm } from './NewBoardForm';

export const NewBoardModal = ({ isOpen, onClose }: NewBoardModalProps) => {
  const [formData, setFormData] = useState<BoardFormData>({
    boardName: '',
    applicationDescription: '',
    keyFeatures: [],
    selectedTemplate: '',
    githubOwner: '',
    githubRepo: '',
    isConnectingRepo: false
  });

  const modalProps = useNewBoardModal(formData, onClose);

  const updateFormData = (updates: Partial<BoardFormData>) => {
    setFormData(prev => ({ ...prev, ...updates }));
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-white" showCloseButton={false}>
        <DialogTitle className="sr-only">
          Create New Board
        </DialogTitle>
        <DialogDescription className="sr-only">
          Create a new board with optional GitHub repository connection and template selection
        </DialogDescription>
        <NewBoardForm
          formData={formData}
          updateFormData={updateFormData}
          modalProps={modalProps}
          onClose={onClose}
        />
      </DialogContent>
    </Dialog>
  );
};