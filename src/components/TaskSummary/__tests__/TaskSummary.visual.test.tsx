import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { TaskSummary } from '../index';

describe('TaskSummary Visual Requirements', () => {
  const mockTask = {
    taskId: 'TASK-MVP-014',
    title: 'Implement Task Summary View Component',
    priority: 'high',
    estimatedMinutes: 120,
    problemStatement: 'Task details are stored but not presented in a summary format - users must read through all fields',
    businessValue: 'Reduces cognitive load and speeds up decision-making for task prioritization and validation',
    implementationApproach: 'Create a TaskSummary component that extracts and displays key information from task data',
    implementationSteps: [
      { stepNumber: 1, title: 'Create TaskSummary component', description: 'Build component to display executive summary' },
      { stepNumber: 2, title: 'Implement key points extraction', description: 'Extract and highlight critical implementation details' },
      { stepNumber: 3, title: 'Add visual indicators', description: 'Use icons and colors for priority and complexity' }
    ],
    requiredExpertise: ['React', 'TypeScript', 'Tailwind CSS'],
    tags: ['frontend', 'ui', 'component']
  };

  it('should fit in viewport without scrolling', () => {
    const { container } = render(<TaskSummary task={mockTask} />);
    const summaryElement = container.firstChild as HTMLElement;
    
    // Check that the component has a reasonable height
    expect(summaryElement).toHaveClass('rounded-lg', 'p-6', 'space-y-4');
    
    // Verify sections are properly spaced
    const sections = container.querySelectorAll('.rounded-lg.p-3');
    expect(sections.length).toBeGreaterThan(0);
  });

  it('should display information with clear visual hierarchy', () => {
    const { container } = render(<TaskSummary task={mockTask} />);
    
    // Check priority badge is prominent
    const priorityBadge = container.querySelector('.rounded-full.text-sm.font-semibold');
    expect(priorityBadge).toBeInTheDocument();
    expect(priorityBadge).toHaveClass('border');
    
    // Check time estimate is visible
    const timeEstimate = container.querySelector('.bg-blue-100.text-blue-800');
    expect(timeEstimate).toBeInTheDocument();
    
    // Check key sections have proper styling
    const problemSection = container.querySelector('.bg-white\\/70');
    expect(problemSection).toBeInTheDocument();
  });

  it('should use visual indicators (icons and colors) effectively', () => {
    const { container } = render(<TaskSummary task={mockTask} />);
    
    // Check for emoji icons in sections
    const textContent = container.textContent || '';
    expect(textContent).toContain('🎯'); // Problem icon
    expect(textContent).toContain('💡'); // Solution icon
    expect(textContent).toContain('💎'); // Business Value icon
    expect(textContent).toContain('📋'); // Implementation Steps icon
    expect(textContent).toContain('⏱️'); // Time icon
    
    // Check priority uses appropriate color
    const priorityElement = container.querySelector('.text-orange-800');
    expect(priorityElement).toBeInTheDocument();
  });

  it('should display implementation approach in summarized format', () => {
    const { container } = render(<TaskSummary task={mockTask} />);
    
    // Verify only first 3 steps are shown
    const stepTitles = ['Create TaskSummary component', 'Implement key points extraction', 'Add visual indicators'];
    stepTitles.forEach(title => {
      expect(container.textContent).toContain(title);
    });
    
    // Should not show 4th step if there was one
    const taskWithManySteps = {
      ...mockTask,
      implementationSteps: [
        ...mockTask.implementationSteps,
        { stepNumber: 4, title: 'Fourth step', description: 'This should not be visible' },
        { stepNumber: 5, title: 'Fifth step', description: 'This should not be visible either' }
      ]
    };
    
    const { container: container2 } = render(<TaskSummary task={taskWithManySteps} />);
    expect(container2.textContent).toContain('+2 more steps...');
    expect(container2.textContent).not.toContain('Fourth step');
  });

  it('should display required expertise tags prominently', () => {
    const { container } = render(<TaskSummary task={mockTask} />);
    
    // Check expertise tags are visible
    const expertiseTags = container.querySelectorAll('.bg-indigo-100.text-indigo-700');
    expect(expertiseTags).toHaveLength(3);
    
    // Verify all expertise items are shown
    ['React', 'TypeScript', 'Tailwind CSS'].forEach(expertise => {
      expect(container.textContent).toContain(expertise);
    });
  });

  it('should use gradient background for visual appeal', () => {
    const { container } = render(<TaskSummary task={mockTask} />);
    const summaryElement = container.firstChild as HTMLElement;
    
    expect(summaryElement).toHaveClass('bg-gradient-to-r', 'from-blue-50', 'to-indigo-50');
  });

  it('should be compact enough to be first section in modal', () => {
    const { container } = render(<TaskSummary task={mockTask} />);
    
    // Check that component uses appropriate spacing
    const summaryElement = container.firstChild as HTMLElement;
    expect(summaryElement).toHaveClass('p-6', 'space-y-4');
    
    // Verify sections use compact padding
    const sections = container.querySelectorAll('.p-3');
    expect(sections.length).toBeGreaterThan(0);
  });
});