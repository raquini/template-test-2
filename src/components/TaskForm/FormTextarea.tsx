import { FC } from 'react';
import { Textarea, Label } from "../../lib/ui-lib";

interface FormTextareaProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  rows?: number;
}

export const FormTextarea: FC<FormTextareaProps> = ({
  label,
  value,
  onChange,
  placeholder,
  error,
  rows = 2
}) => {
  return (
    <div>
      <Label className="block text-sm font-medium mb-1">
        {label}
      </Label>
      <Textarea
        className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
      {error && (
        <p className="text-red-500 text-xs mt-1">{error}</p>
      )}
    </div>
  );
};