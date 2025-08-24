export interface Message {
  id: string;
  sender: 'user' | 'ai';
  content: string;
  timestamp: number;
}

export interface ChatInterfaceProps {
  onSendMessage: (message: string) => void;
  messages: Message[];
  isLoading?: boolean;
  placeholder?: string;
}