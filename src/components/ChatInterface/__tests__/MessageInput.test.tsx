import { describe, test, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MessageInput } from '../MessageInput';

describe('MessageInput', () => {
  const mockOnSendMessage = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('renders textarea and send button', () => {
    render(<MessageInput onSendMessage={mockOnSendMessage} />);
    
    expect(screen.getByRole('textbox')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /send/i })).toBeInTheDocument();
  });

  test('uses default placeholder when not provided', () => {
    render(<MessageInput onSendMessage={mockOnSendMessage} />);
    
    expect(screen.getByPlaceholderText('Describe the task you want to create...')).toBeInTheDocument();
  });

  test('uses custom placeholder when provided', () => {
    render(<MessageInput onSendMessage={mockOnSendMessage} placeholder="Custom placeholder" />);
    
    expect(screen.getByPlaceholderText('Custom placeholder')).toBeInTheDocument();
  });

  test('calls onSendMessage with trimmed text on form submit', async () => {
    render(<MessageInput onSendMessage={mockOnSendMessage} />);
    
    const textarea = screen.getByRole('textbox');
    const button = screen.getByRole('button', { name: /send/i });
    
    await userEvent.type(textarea, '  Test message  ');
    await userEvent.click(button);
    
    expect(mockOnSendMessage).toHaveBeenCalledWith('Test message');
  });

  test('clears input after sending message', async () => {
    render(<MessageInput onSendMessage={mockOnSendMessage} />);
    
    const textarea = screen.getByRole('textbox');
    const button = screen.getByRole('button', { name: /send/i });
    
    await userEvent.type(textarea, 'Test message');
    await userEvent.click(button);
    
    expect(textarea).toHaveValue('');
  });

  test('does not send empty messages', async () => {
    render(<MessageInput onSendMessage={mockOnSendMessage} />);
    
    const button = screen.getByRole('button', { name: /send/i });
    
    await userEvent.click(button);
    
    expect(mockOnSendMessage).not.toHaveBeenCalled();
  });

  test('does not send whitespace-only messages', async () => {
    render(<MessageInput onSendMessage={mockOnSendMessage} />);
    
    const textarea = screen.getByRole('textbox');
    const button = screen.getByRole('button', { name: /send/i });
    
    await userEvent.type(textarea, '   ');
    await userEvent.click(button);
    
    expect(mockOnSendMessage).not.toHaveBeenCalled();
  });

  test('sends message on Enter key press', async () => {
    render(<MessageInput onSendMessage={mockOnSendMessage} />);
    
    const textarea = screen.getByRole('textbox');
    
    await userEvent.type(textarea, 'Test message');
    fireEvent.keyDown(textarea, { key: 'Enter', code: 'Enter' });
    
    expect(mockOnSendMessage).toHaveBeenCalledWith('Test message');
  });

  test('does not send message on Shift+Enter', async () => {
    render(<MessageInput onSendMessage={mockOnSendMessage} />);
    
    const textarea = screen.getByRole('textbox');
    
    await userEvent.type(textarea, 'Test message');
    fireEvent.keyDown(textarea, { key: 'Enter', code: 'Enter', shiftKey: true });
    
    expect(mockOnSendMessage).not.toHaveBeenCalled();
  });

  test('disables input when isDisabled is true', () => {
    render(<MessageInput onSendMessage={mockOnSendMessage} isDisabled={true} />);
    
    const textarea = screen.getByRole('textbox');
    const button = screen.getByRole('button', { name: /send/i });
    
    expect(textarea).toBeDisabled();
    expect(button).toBeDisabled();
  });

  test('does not send message when disabled', async () => {
    render(<MessageInput onSendMessage={mockOnSendMessage} isDisabled={true} />);
    
    const button = screen.getByRole('button', { name: /send/i });
    
    await userEvent.click(button);
    
    expect(mockOnSendMessage).not.toHaveBeenCalled();
  });

  test('button is disabled when input is empty', () => {
    render(<MessageInput onSendMessage={mockOnSendMessage} />);
    
    const button = screen.getByRole('button', { name: /send/i });
    
    expect(button).toBeDisabled();
  });

  test('button is enabled when input has text', async () => {
    render(<MessageInput onSendMessage={mockOnSendMessage} />);
    
    const textarea = screen.getByRole('textbox');
    const button = screen.getByRole('button', { name: /send/i });
    
    await userEvent.type(textarea, 'Test');
    
    expect(button).not.toBeDisabled();
  });

  test('textarea has correct number of rows', () => {
    render(<MessageInput onSendMessage={mockOnSendMessage} />);
    
    const textarea = screen.getByRole('textbox');
    
    expect(textarea).toHaveAttribute('rows', '2');
  });
});