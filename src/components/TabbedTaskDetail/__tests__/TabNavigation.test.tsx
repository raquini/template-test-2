import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { TabNavigation } from '../TabNavigation';

describe('TabNavigation', () => {
  const mockTabs = [
    { id: 'tab1', label: 'Tab 1', icon: '📋' },
    { id: 'tab2', label: 'Tab 2', icon: '📑' },
    { id: 'tab3', label: 'Tab 3', icon: '{ }' },
  ];

  const mockOnTabChange = vi.fn();

  beforeEach(() => {
    mockOnTabChange.mockClear();
  });

  it('should render all tabs', () => {
    render(
      <TabNavigation 
        tabs={mockTabs} 
        activeTab="tab1" 
        onTabChange={mockOnTabChange} 
      />
    );

    expect(screen.getByText('Tab 1')).toBeInTheDocument();
    expect(screen.getByText('Tab 2')).toBeInTheDocument();
    expect(screen.getByText('Tab 3')).toBeInTheDocument();
  });

  it('should highlight active tab', () => {
    render(
      <TabNavigation 
        tabs={mockTabs} 
        activeTab="tab2" 
        onTabChange={mockOnTabChange} 
      />
    );

    const tab2Button = screen.getByRole('tab', { name: /Tab 2/ });
    expect(tab2Button).toHaveClass('text-blue-600');
    expect(tab2Button).toHaveAttribute('aria-selected', 'true');
  });

  it('should call onTabChange when tab is clicked', () => {
    render(
      <TabNavigation 
        tabs={mockTabs} 
        activeTab="tab1" 
        onTabChange={mockOnTabChange} 
      />
    );

    fireEvent.click(screen.getByText('Tab 2'));
    expect(mockOnTabChange).toHaveBeenCalledWith('tab2');
  });

  it('should display tab icons', () => {
    render(
      <TabNavigation 
        tabs={mockTabs} 
        activeTab="tab1" 
        onTabChange={mockOnTabChange} 
      />
    );

    expect(screen.getByText('📋')).toBeInTheDocument();
    expect(screen.getByText('📑')).toBeInTheDocument();
    expect(screen.getByText('{ }')).toBeInTheDocument();
  });

  it('should have proper ARIA attributes', () => {
    render(
      <TabNavigation 
        tabs={mockTabs} 
        activeTab="tab1" 
        onTabChange={mockOnTabChange} 
      />
    );

    const tablist = screen.getByRole('tablist');
    expect(tablist).toBeInTheDocument();

    const tabs = screen.getAllByRole('tab');
    expect(tabs).toHaveLength(3);

    tabs.forEach((tab, index) => {
      expect(tab).toHaveAttribute('id', `tab-${mockTabs[index].id}`);
      expect(tab).toHaveAttribute('aria-controls', `tabpanel-${mockTabs[index].id}`);
    });
  });
});