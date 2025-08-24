import { Label, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../lib/ui-lib";
import { Template, BoardFormData, templates } from './types';

interface TemplateSelectorProps {
  formData: BoardFormData;
  onUpdate: (updates: Partial<BoardFormData>) => void;
}

export const TemplateSelector = ({ formData, onUpdate }: TemplateSelectorProps) => {
  return (
    <div>
      <Label htmlFor="template">
        Use Template (Optional)
      </Label>
      <Select
        value={formData.selectedTemplate || 'none'}
        onValueChange={(value) => onUpdate({ selectedTemplate: value === 'none' ? '' : value as Template })}
      >
        <SelectTrigger id="template">
          <SelectValue placeholder="No template" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="none">No template</SelectItem>
          {templates.map(template => (
            <SelectItem key={template.value} value={template.value}>
              {template.label} - {template.description}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      
      {formData.selectedTemplate && (
        <p className="mt-2 text-sm text-gray-600">
          This template will create predefined columns for your board
        </p>
      )}
    </div>
  );
};