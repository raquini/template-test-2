import { FC } from 'react';
import { Id } from '../../../convex/_generated/dataModel';
import { Analytics } from '../Analytics';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription,
  DialogHeader, 
  DialogTitle,
  DialogClose
} from "../../lib/ui-lib";
import { X } from 'lucide-react';

interface AnalyticsModalProps {
  isOpen: boolean;
  onClose: () => void;
  boardId: Id<'boards'>;
}

export const AnalyticsModal: FC<AnalyticsModalProps> = ({
  isOpen,
  onClose,
  boardId
}) => {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-6xl max-h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>📊 Board Analytics</DialogTitle>
          <DialogDescription>
            View real-time analytics, task distribution, and completion metrics for your board
          </DialogDescription>
          <DialogClose className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
            <X className="h-4 w-4" />
            <span className="sr-only">Close</span>
          </DialogClose>
        </DialogHeader>
        <div className="flex-1 overflow-auto">
          <Analytics boardId={boardId} />
        </div>
      </DialogContent>
    </Dialog>
  );
};