import { FC } from 'react';
import { Input, Label } from "../../lib/ui-lib";

interface FormInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  type?: string;
}

export const FormInput: FC<FormInputProps> = ({
  label,
  value,
  onChange,
  placeholder,
  error,
  type = 'text'
}) => {
  return (
    <div>
      <Label className="block text-sm font-medium mb-1">
        {label}
      </Label>
      <Input
        type={type}
        className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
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