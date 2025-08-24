import { Input, Label } from "../../lib/ui-lib";
import { BoardFormData } from './types';

interface BoardBasicInfoProps {
  formData: BoardFormData;
  onUpdate: (updates: Partial<BoardFormData>) => void;
}

export const BoardBasicInfo = ({ formData, onUpdate }: BoardBasicInfoProps) => {
  return (
    <div>
      <Label htmlFor="board-name">
        Board Name *
      </Label>
      <Input
        id="board-name"
        type="text"
        value={formData.boardName}
        onChange={(e) => onUpdate({ boardName: e.target.value })}
        placeholder="Enter board name"
        required
      />
    </div>
  );
};