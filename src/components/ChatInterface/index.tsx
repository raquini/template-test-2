import { FC } from 'react';
import { ChatInterfaceProps } from './types';
import { MessageList } from './MessageList';
import { MessageInput } from './MessageInput';

export const ChatInterface: FC<ChatInterfaceProps> = ({
  onSendMessage,
  messages,
  isLoading = false,
  placeholder
}) => {
  return (
    <div className="flex flex-col h-full bg-white rounded-lg border">
      <div className="border-b px-4 py-3 flex-shrink-0">
        <h3 className="text-lg font-semibold text-gray-900">AI Task Assistant</h3>
        <p className="text-sm text-gray-600">Describe what you want to build</p>
      </div>
      
      <MessageList messages={messages} isLoading={isLoading} />
      
      <MessageInput 
        onSendMessage={onSendMessage}
        isDisabled={isLoading}
        placeholder={placeholder}
      />
    </div>
  );
};

export type { Message, ChatInterfaceProps } from './types';