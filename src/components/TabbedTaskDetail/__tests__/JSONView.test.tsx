import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { JSONView } from '../JSONView';

describe('JSONView', () => {
  const mockTask = {
    taskId: 'TEST-001',
    title: 'Test Task',
    priority: 'high',
    tags: ['test', 'json'],
    metadata: {
      version: '1.0.0',
      createdAt: 1234567890
    }
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should display formatted JSON', () => {
    render(<JSONView task={mockTask} />);
    
    expect(screen.getByText(/"taskId"/)).toBeInTheDocument();
    expect(screen.getByText(/"TEST-001"/)).toBeInTheDocument();
    expect(screen.getByText(/"priority"/)).toBeInTheDocument();
    expect(screen.getByText(/"high"/)).toBeInTheDocument();
  });

  it('should have search functionality', () => {
    render(<JSONView task={mockTask} />);
    
    const searchInput = screen.getByPlaceholderText('Search JSON...');
    expect(searchInput).toBeInTheDocument();
    
    fireEvent.change(searchInput, { target: { value: 'priority' } });
    
    expect(screen.getByText(/"priority"/)).toBeInTheDocument();
  });

  it('should copy JSON to clipboard', async () => {
    const mockWriteText = vi.fn();
    Object.assign(navigator, {
      clipboard: {
        writeText: mockWriteText.mockResolvedValue(undefined)
      }
    });

    render(<JSONView task={mockTask} />);
    
    const copyButton = screen.getByText(/Copy JSON/);
    fireEvent.click(copyButton);
    
    expect(mockWriteText).toHaveBeenCalledWith(JSON.stringify(mockTask, null, 2));
    
    await waitFor(() => {
      expect(screen.getByText('✓ Copied!')).toBeInTheDocument();
    });
  });

  it('should show feedback after copying', async () => {
    const mockWriteText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, {
      clipboard: { writeText: mockWriteText }
    });

    render(<JSONView task={mockTask} />);
    
    const copyButton = screen.getByText(/Copy JSON/);
    fireEvent.click(copyButton);
    
    await waitFor(() => {
      expect(screen.getByText('✓ Copied!')).toBeInTheDocument();
    });
    
    await waitFor(() => {
      expect(screen.getByText(/Copy JSON/)).toBeInTheDocument();
    }, { timeout: 3000 });
  });

  it('should filter JSON based on search term', () => {
    const largeTask = {
      ...mockTask,
      description: 'This is a test',
      implementation: 'Some implementation details',
      unrelatedField: 'Should not appear when searching for priority'
    };

    render(<JSONView task={largeTask} />);
    
    const searchInput = screen.getByPlaceholderText('Search JSON...');
    fireEvent.change(searchInput, { target: { value: 'priority' } });
    
    expect(screen.getByText(/"priority"/)).toBeInTheDocument();
    expect(screen.queryByText(/"unrelatedField"/)).not.toBeInTheDocument();
  });

  it('should display JSON in scrollable container', () => {
    render(<JSONView task={mockTask} />);
    
    const container = screen.getByText(/"taskId"/).closest('.overflow-auto');
    expect(container).toBeInTheDocument();
    expect(container).toHaveClass('max-h-[60vh]');
  });
});