export interface CreateTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  boardId: string;
  defaultColumn?: string;
}