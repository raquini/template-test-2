import { Button } from "../../lib/ui-lib";

interface ModalFooterProps {
  onClose: () => void;
  onSubmit: () => void;
  isSubmitting: boolean;
  canSubmit: boolean;
}

export const ModalFooter = ({ onClose, onSubmit, isSubmitting, canSubmit }: ModalFooterProps) => {
  return (
    <div className="flex justify-end gap-3 p-6 border-t">
      <Button
        type="button"
        onClick={onClose}
        variant="outline"
        disabled={isSubmitting}
      >
        Cancel
      </Button>
      <Button
        type="submit"
        onClick={onSubmit}
        variant="default"
        disabled={!canSubmit || isSubmitting}
      >
        {isSubmitting ? 'Creating...' : 'Create Board'}
      </Button>
    </div>
  );
};