import { FC, useState, FormEvent, KeyboardEvent } from 'react';
import { Button, Textarea } from "../../lib/ui-lib";

interface MessageInputProps {
  onSendMessage: (message: string) => void;
  isDisabled?: boolean;
  placeholder?: string;
}

export const MessageInput: FC<MessageInputProps> = ({ 
  onSendMessage, 
  isDisabled = false,
  placeholder = "Describe the task you want to create..." 
}) => {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() && !isDisabled) {
      onSendMessage(inputValue.trim());
      setInputValue('');
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e as unknown as FormEvent);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="border-t p-4 flex-shrink-0">
      <div className="flex gap-2">
        <Textarea
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={isDisabled}
          className="flex-1 resize-none"
          rows={2}
        />
        <Button
          type="submit"
          disabled={!inputValue.trim() || isDisabled}
          variant="default"
          className="px-4 py-2"
        >
          Send
        </Button>
      </div>
    </form>
  );
};