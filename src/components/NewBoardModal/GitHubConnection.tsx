import { Checkbox, Input, Label } from "../../lib/ui-lib";
import { BoardFormData } from './types';

interface GitHubConnectionProps {
  formData: BoardFormData;
  onUpdate: (updates: Partial<BoardFormData>) => void;
  validationStatus: 'idle' | 'validating' | 'valid' | 'invalid';
  validationMessage: string;
}

export const GitHubConnection = ({ 
  formData, 
  onUpdate, 
  validationStatus, 
  validationMessage 
}: GitHubConnectionProps) => {
  const statusColor = validationStatus === 'valid' ? 'text-green-600' : 'text-red-600';
  
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Checkbox
          id="connect-repo"
          checked={formData.isConnectingRepo}
          onCheckedChange={(checked) => onUpdate({ isConnectingRepo: checked as boolean })}
        />
        <Label htmlFor="connect-repo" className="text-sm font-medium">
          Connect to GitHub Repository
        </Label>
      </div>
      
      {formData.isConnectingRepo && (
        <>
          <div className="grid grid-cols-2 gap-4">
            <Input
              type="text"
              value={formData.githubOwner}
              onChange={(e) => onUpdate({ githubOwner: e.target.value })}
              placeholder="Owner/Organization"
            />
            <Input
              type="text"
              value={formData.githubRepo}
              onChange={(e) => onUpdate({ githubRepo: e.target.value })}
              placeholder="Repository name"
            />
          </div>
          {validationStatus !== 'idle' && (
            <div className={`text-sm ${statusColor}`}>{validationMessage}</div>
          )}
        </>
      )}
    </div>
  );
};