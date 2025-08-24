import { describe, test, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MessageList } from '../MessageList';
import { Message } from '../types';

describe('MessageList', () => {
  const mockMessages: Message[] = [
    {
      id: '1',
      sender: 'user',
      content: 'User message',
      timestamp: Date.now(),
    },
    {
      id: '2',
      sender: 'ai',
      content: 'AI response',
      timestamp: Date.now(),
    },
  ];

  test('renders messages', () => {
    render(<MessageList messages={mockMessages} />);
    
    expect(screen.getByText('User message')).toBeInTheDocument();
    expect(screen.getByText('AI response')).toBeInTheDocument();
  });

  test('applies correct styles for user messages', () => {
    render(<MessageList messages={[mockMessages[0]]} />);
    
    const userMessage = screen.getByText('User message').parentElement;
    expect(userMessage).toHaveClass('bg-blue-600', 'text-white');
  });

  test('applies correct styles for AI messages', () => {
    render(<MessageList messages={[mockMessages[1]]} />);
    
    const aiMessage = screen.getByText('AI response').parentElement;
    expect(aiMessage).toHaveClass('bg-gray-100', 'text-gray-900');
  });

  test('renders loading indicator when isLoading is true', () => {
    render(<MessageList messages={[]} isLoading={true} />);
    
    const loadingIndicators = screen.getAllByRole('generic').filter(
      el => el.className.includes('animate-bounce')
    );
    expect(loadingIndicators).toHaveLength(3);
  });

  test('does not render loading indicator when isLoading is false', () => {
    render(<MessageList messages={[]} isLoading={false} />);
    
    const loadingIndicators = screen.queryAllByRole('generic').filter(
      el => el.className.includes('animate-bounce')
    );
    expect(loadingIndicators).toHaveLength(0);
  });

  test('renders multiple messages in order', () => {
    const { rerender } = render(<MessageList messages={[mockMessages[0]]} />);
    
    expect(screen.getByText('User message')).toBeInTheDocument();
    expect(screen.queryByText('AI response')).not.toBeInTheDocument();
    
    rerender(<MessageList messages={mockMessages} />);
    
    expect(screen.getByText('User message')).toBeInTheDocument();
    expect(screen.getByText('AI response')).toBeInTheDocument();
  });

  test('aligns user messages to the right', () => {
    render(<MessageList messages={[mockMessages[0]]} />);
    
    const messageContainer = screen.getByText('User message')
      .parentElement?.parentElement;
    expect(messageContainer).toHaveClass('justify-end');
  });

  test('aligns AI messages to the left', () => {
    render(<MessageList messages={[mockMessages[1]]} />);
    
    const messageContainer = screen.getByText('AI response')
      .parentElement?.parentElement;
    expect(messageContainer).toHaveClass('justify-start');
  });

  test('preserves whitespace in messages', () => {
    const messageWithWhitespace: Message = {
      id: '3',
      sender: 'user',
      content: 'Line 1\n\nLine 2\n   Indented',
      timestamp: Date.now(),
    };

    render(<MessageList messages={[messageWithWhitespace]} />);
    
    const messageElement = screen.getByText(/Line 1/);
    expect(messageElement).toHaveClass('whitespace-pre-wrap');
  });
});