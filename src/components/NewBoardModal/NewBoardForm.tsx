import { DialogHeader, DialogTitle, DialogFooter, Button } from "../../lib/ui-lib";
import { BoardFormData } from './types';
import { BoardBasicInfo } from './BoardBasicInfo';
import { TemplateSelector } from './TemplateSelector';
import { GitHubConnection } from './GitHubConnection';
import { ApplicationContext } from './ApplicationContext';

interface NewBoardFormProps {
  formData: BoardFormData;
  updateFormData: (updates: Partial<BoardFormData>) => void;
  modalProps: {
    isSubmitting: boolean;
    error: string;
    validationStatus: 'idle' | 'validating' | 'valid' | 'invalid';
    validationMessage: string;
    handleSubmit: () => void;
  };
  onClose: () => void;
}

export const NewBoardForm = ({ formData, updateFormData, modalProps, onClose }: NewBoardFormProps) => {
  const canSubmit = formData.boardName.trim().length > 0 && formData.applicationDescription.trim().length > 0;
  
  return (
    <>
      <DialogHeader>
        <DialogTitle>Create New Board</DialogTitle>
      </DialogHeader>
      
      <form onSubmit={(e) => { e.preventDefault(); modalProps.handleSubmit(); }} className="space-y-6">
        {modalProps.error && (
          <div className="p-3 bg-red-100 text-red-700 rounded-md">{modalProps.error}</div>
        )}
        
        <BoardBasicInfo formData={formData} onUpdate={updateFormData} />
        <ApplicationContext formData={formData} onUpdate={updateFormData} />
        <TemplateSelector formData={formData} onUpdate={updateFormData} />
        <GitHubConnection 
          formData={formData} 
          onUpdate={updateFormData}
          validationStatus={modalProps.validationStatus}
          validationMessage={modalProps.validationMessage}
        />
      </form>
      
      <DialogFooter>
        <Button variant="outline" onClick={onClose} disabled={modalProps.isSubmitting}>
          Cancel
        </Button>
        <Button 
          onClick={modalProps.handleSubmit}
          disabled={!canSubmit || modalProps.isSubmitting}
        >
          {modalProps.isSubmitting ? 'Creating...' : 'Create Board'}
        </Button>
      </DialogFooter>
    </>
  );
};