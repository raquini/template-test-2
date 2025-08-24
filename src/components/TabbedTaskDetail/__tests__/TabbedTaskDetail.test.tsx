import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { TabbedTaskDetail } from '../index';

// Mock the lazy loaded components
vi.mock('../SummaryView', () => ({
  SummaryView: () => <div>Summary View Content</div>
}));

vi.mock('../DetailedView', () => ({
  DetailedView: () => <div>Detailed View Content</div>
}));

vi.mock('../JSONView', () => ({
  JSONView: () => <div>JSON View Content</div>
}));

describe('TabbedTaskDetail', () => {
  const mockTask = {
    taskId: 'TEST-001',
    title: 'Test Task',
    priority: 'high',
    estimatedMinutes: 120,
    problemStatement: 'Test problem',
    businessValue: 'Test value',
    implementationApproach: 'Test approach',
    implementationSteps: [],
    requiredExpertise: ['React', 'TypeScript']
  };

  beforeEach(() => {
    sessionStorage.clear();
  });

  it('should render with default tab (summary)', async () => {
    render(<TabbedTaskDetail task={mockTask} />);
    
    await waitFor(() => {
      expect(screen.getByText('Summary View Content')).toBeInTheDocument();
    });
  });

  it('should switch tabs when clicked', async () => {
    render(<TabbedTaskDetail task={mockTask} />);
    
    const detailedTab = screen.getByText('Detailed');
    fireEvent.click(detailedTab);
    
    await waitFor(() => {
      expect(screen.getByText('Detailed View Content')).toBeInTheDocument();
    });
  });

  it('should save active tab to session storage', async () => {
    render(<TabbedTaskDetail task={mockTask} />);
    
    const jsonTab = screen.getByText('JSON');
    fireEvent.click(jsonTab);
    
    await waitFor(() => {
      expect(sessionStorage.getItem('taskModal-activeTab')).toBe('json');
    });
  });

  it('should restore active tab from session storage', async () => {
    sessionStorage.setItem('taskModal-activeTab', 'detailed');
    
    render(<TabbedTaskDetail task={mockTask} />);
    
    await waitFor(() => {
      expect(screen.getByText('Detailed View Content')).toBeInTheDocument();
    });
  });

  it('should show loading spinner while lazy loading', () => {
    render(<TabbedTaskDetail task={mockTask} />);
    
    const spinner = document.querySelector('.animate-spin');
    expect(spinner).toBeInTheDocument();
  });

  it('should render tab dropdown on mobile', () => {
    // Mock mobile viewport
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 375
    });
    
    render(<TabbedTaskDetail task={mockTask} />);
    
    // Should show dropdown container on mobile
    const dropdownContainer = document.querySelector('.block.sm\\:hidden');
    expect(dropdownContainer).toBeInTheDocument();
    
    // Should hide regular tabs on mobile
    const tabsContainer = document.querySelector('.hidden.sm\\:block');
    expect(tabsContainer).toBeInTheDocument();
  });

  it('should have proper ARIA attributes', async () => {
    render(<TabbedTaskDetail task={mockTask} />);
    
    await waitFor(() => {
      const tabPanel = screen.getByRole('tabpanel');
      expect(tabPanel).toBeInTheDocument();
      expect(tabPanel).toHaveAttribute('id', 'tabpanel-summary');
      expect(tabPanel).toHaveAttribute('aria-labelledby', 'tab-summary');
    });
  });

  it('should render all three tabs', () => {
    render(<TabbedTaskDetail task={mockTask} />);
    
    expect(screen.getByText('Summary')).toBeInTheDocument();
    expect(screen.getByText('Detailed')).toBeInTheDocument();
    expect(screen.getByText('JSON')).toBeInTheDocument();
  });

  it('should display tab icons', () => {
    render(<TabbedTaskDetail task={mockTask} />);
    
    expect(screen.getByText('📋')).toBeInTheDocument();
    expect(screen.getByText('📑')).toBeInTheDocument();
    expect(screen.getByText('{ }')).toBeInTheDocument();
  });
});