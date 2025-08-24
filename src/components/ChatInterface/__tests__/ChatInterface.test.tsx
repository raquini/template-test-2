import { describe, test, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ChatInterface } from '../index';
import { Message } from '../types';

vi.mock('../MessageList', () => ({
  MessageList: ({ messages, isLoading }: { messages: Message[]; isLoading?: boolean }) => (
    <div data-testid="message-list">
      {messages.map((msg: Message) => (
        <div key={msg.id} data-testid={`message-${msg.id}`}>
          {msg.content}
        </div>
      ))}
      {isLoading && <div data-testid="loading">Loading...</div>}
    </div>
  ),
}));

vi.mock('../MessageInput', () => ({
  MessageInput: ({ onSendMessage, isDisabled, placeholder }: { onSendMessage: (msg: string) => void; isDisabled?: boolean; placeholder?: string }) => (
    <div data-testid="message-input">
      <button
        data-testid="send-button"
        onClick={() => onSendMessage('test message')}
        disabled={isDisabled}
      >
        Send
      </button>
      {placeholder && <span data-testid="placeholder">{placeholder}</span>}
    </div>
  ),
}));

describe('ChatInterface', () => {
  const mockOnSendMessage = vi.fn();
  const defaultProps = {
    onSendMessage: mockOnSendMessage,
    messages: [],
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('renders with title and description', () => {
    render(<ChatInterface {...defaultProps} />);
    
    expect(screen.getByText('AI Task Assistant')).toBeInTheDocument();
    expect(screen.getByText('Describe what you want to build')).toBeInTheDocument();
  });

  test('renders MessageList component', () => {
    render(<ChatInterface {...defaultProps} />);
    
    expect(screen.getByTestId('message-list')).toBeInTheDocument();
  });

  test('renders MessageInput component', () => {
    render(<ChatInterface {...defaultProps} />);
    
    expect(screen.getByTestId('message-input')).toBeInTheDocument();
  });

  test('passes messages to MessageList', () => {
    const messages: Message[] = [
      {
        id: '1',
        sender: 'user',
        content: 'Hello',
        timestamp: Date.now(),
      },
      {
        id: '2',
        sender: 'ai',
        content: 'Hi there!',
        timestamp: Date.now(),
      },
    ];

    render(<ChatInterface {...defaultProps} messages={messages} />);
    
    expect(screen.getByTestId('message-1')).toHaveTextContent('Hello');
    expect(screen.getByTestId('message-2')).toHaveTextContent('Hi there!');
  });

  test('passes isLoading to MessageList', () => {
    render(<ChatInterface {...defaultProps} isLoading={true} />);
    
    expect(screen.getByTestId('loading')).toBeInTheDocument();
  });

  test('passes placeholder to MessageInput', () => {
    const placeholder = 'Type your message...';
    render(<ChatInterface {...defaultProps} placeholder={placeholder} />);
    
    expect(screen.getByTestId('placeholder')).toHaveTextContent(placeholder);
  });

  test('disables MessageInput when loading', () => {
    render(<ChatInterface {...defaultProps} isLoading={true} />);
    
    const sendButton = screen.getByTestId('send-button');
    expect(sendButton).toBeDisabled();
  });

  test('calls onSendMessage when message is sent', () => {
    render(<ChatInterface {...defaultProps} />);
    
    const sendButton = screen.getByTestId('send-button');
    sendButton.click();
    
    expect(mockOnSendMessage).toHaveBeenCalledWith('test message');
  });
});