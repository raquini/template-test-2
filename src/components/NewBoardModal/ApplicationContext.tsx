import { Label, Textarea, Input, Button } from "../../lib/ui-lib";
import { BoardFormData } from './types';
import { Plus, X } from 'lucide-react';

interface ApplicationContextProps {
  formData: BoardFormData;
  onUpdate: (updates: Partial<BoardFormData>) => void;
}

export const ApplicationContext = ({ formData, onUpdate }: ApplicationContextProps) => {
  const addKeyFeature = () => {
    onUpdate({ keyFeatures: [...formData.keyFeatures, ''] });
  };

  const updateKeyFeature = (index: number, value: string) => {
    const updated = [...formData.keyFeatures];
    updated[index] = value;
    onUpdate({ keyFeatures: updated });
  };

  const removeKeyFeature = (index: number) => {
    onUpdate({ 
      keyFeatures: formData.keyFeatures.filter((_, i) => i !== index) 
    });
  };

  return (
    <div className="space-y-4 border-t pt-4">
      <h3 className="font-semibold text-lg">Application Context</h3>
      
      <div className="space-y-2">
        <Label htmlFor="applicationDescription">
          Application Description *
          <span className="text-sm text-muted-foreground ml-2">(What are you building?)</span>
        </Label>
        <Textarea
          id="applicationDescription"
          value={formData.applicationDescription}
          onChange={(e) => onUpdate({ applicationDescription: e.target.value })}
          placeholder="Describe in detail what this application will do, its main purpose, target users, and core functionality..."
          rows={6}
          className="w-full"
          required
        />
      </div>

      <div className="space-y-2">
        <Label>Key Features</Label>
        {formData.keyFeatures.map((feature, index) => (
          <div key={index} className="flex gap-2">
            <Input
              value={feature}
              onChange={(e) => updateKeyFeature(index, e.target.value)}
              placeholder="Describe a key feature..."
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => removeKeyFeature(index)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        ))}
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={addKeyFeature}
          className="w-full"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Feature
        </Button>
      </div>
    </div>
  );
};