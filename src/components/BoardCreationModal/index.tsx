import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, Button } from "../../lib/ui-lib";
import { Sparkles, FileText } from 'lucide-react';
import { AIBoardCreation } from '../AIBoardCreation';
import { NewBoardModal } from '../NewBoardModal';

interface BoardCreationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BoardCreationModal = ({ isOpen, onClose }: BoardCreationModalProps) => {
  const [creationMode, setCreationMode] = useState<'choose' | 'ai' | 'manual'>('choose');
  
  
  const handleClose = () => {
    setCreationMode('choose');
    onClose();
  };
  
  if (creationMode === 'ai') {
    return <AIBoardCreation isOpen={isOpen} onClose={handleClose} />;
  }
  
  if (creationMode === 'manual') {
    return <NewBoardModal isOpen={isOpen} onClose={handleClose} />;
  }
  
  // If Dialog fails, show a fallback
  if (!isOpen) {
    return null;
  }

  
  // Fallback to direct rendering if Dialog doesn't work
  if (!Dialog || !DialogContent) {
    console.error('❌ Dialog components not available, falling back to NewBoardModal');
    return <NewBoardModal isOpen={isOpen} onClose={handleClose} />;
  }
  
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent className="max-w-2xl bg-white">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-center">How would you like to create your board?</DialogTitle>
          <DialogDescription className="text-center text-muted-foreground">
            Choose between AI-powered creation or manual setup
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid grid-cols-2 gap-4 py-6">
          <button
            onClick={() => {
              setCreationMode('ai');
            }}
            className="group relative flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-lg hover:border-primary hover:bg-primary/5 transition-all"
          >
            <div className="absolute -top-2 -right-2">
              <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
                Recommended
              </span>
            </div>
            <Sparkles className="w-12 h-12 mb-4 text-primary group-hover:scale-110 transition-transform" />
            <h3 className="text-lg font-semibold mb-2">AI-Powered Creation</h3>
            <p className="text-sm text-muted-foreground text-center">
              Describe your idea in natural language and let AI generate a comprehensive project plan
            </p>
          </button>
          
          <button
            onClick={() => {
              setCreationMode('manual');
            }}
            className="group flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-lg hover:border-primary hover:bg-primary/5 transition-all"
          >
            <FileText className="w-12 h-12 mb-4 text-muted-foreground group-hover:text-primary group-hover:scale-110 transition-all" />
            <h3 className="text-lg font-semibold mb-2">Manual Creation</h3>
            <p className="text-sm text-muted-foreground text-center">
              Fill out a form with specific details about your project
            </p>
          </button>
        </div>
        
        <div className="flex justify-center pb-4">
          <Button variant="outline" onClick={handleClose}>
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};