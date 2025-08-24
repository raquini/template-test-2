import { Label, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../lib/ui-lib";
import { BoardType, Visibility, BoardFormData } from './types';

interface BoardTypeSelectorProps {
  formData: BoardFormData;
  onUpdate: (updates: Partial<BoardFormData>) => void;
}

export const BoardTypeSelector = ({ formData, onUpdate }: BoardTypeSelectorProps) => {
  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="board-type">
          Board Type
        </Label>
        <Select
          value={formData.boardType}
          onValueChange={(value) => onUpdate({ boardType: value as BoardType })}
        >
          <SelectTrigger id="board-type">
            <SelectValue placeholder="Select board type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="project">Project</SelectItem>
            <SelectItem value="template">Template</SelectItem>
            <SelectItem value="personal">Personal</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <div>
        <Label htmlFor="visibility">
          Visibility
        </Label>
        <Select
          value={formData.visibility}
          onValueChange={(value) => onUpdate({ visibility: value as Visibility })}
        >
          <SelectTrigger id="visibility">
            <SelectValue placeholder="Select visibility" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="private">Private</SelectItem>
            <SelectItem value="public">Public</SelectItem>
            <SelectItem value="team">Team</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};