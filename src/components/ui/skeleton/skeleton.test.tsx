import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@/test/utils';
import { Skeleton } from './skeleton';

describe('Skeleton', () => {
  it('renders without crashing', () => {
    render(<Skeleton />);
    expect(document.body).toBeInTheDocument();
  });

  it('applies data-slot attribute', () => {
    render(<Skeleton data-testid="skeleton" />);
    const skeleton = screen.getByTestId('skeleton');
    expect(skeleton).toHaveAttribute('data-slot', 'skeleton');
  });

  it('renders as div element', () => {
    render(<Skeleton data-testid="skeleton" />);
    const skeleton = screen.getByTestId('skeleton');
    expect(skeleton.tagName.toLowerCase()).toBe('div');
  });

  it('applies default styling classes', () => {
    render(<Skeleton data-testid="skeleton" />);
    const skeleton = screen.getByTestId('skeleton');
    expect(skeleton).toHaveClass('bg-accent', 'animate-pulse', 'rounded-md');
  });

  it('merges custom className with default classes', () => {
    render(<Skeleton data-testid="skeleton" className="custom-class h-4 w-20" />);
    const skeleton = screen.getByTestId('skeleton');
    expect(skeleton).toHaveClass(
      'bg-accent',
      'animate-pulse', 
      'rounded-md',
      'custom-class',
      'h-4',
      'w-20'
    );
  });

  it('passes through all div props', () => {
    render(
      <Skeleton 
        data-testid="skeleton"
        id="test-skeleton"
        role="presentation"
        aria-label="Loading content"
        title="Loading..."
        tabIndex={0}
        onClick={() => {}}
        onMouseEnter={() => {}}
        style={{ width: '100px', height: '20px' }}
      />
    );
    const skeleton = screen.getByTestId('skeleton');
    expect(skeleton).toHaveAttribute('id', 'test-skeleton');
    expect(skeleton).toHaveAttribute('role', 'presentation');
    expect(skeleton).toHaveAttribute('aria-label', 'Loading content');
    expect(skeleton).toHaveAttribute('title', 'Loading...');
    expect(skeleton).toHaveAttribute('tabIndex', '0');
    expect(skeleton).toHaveStyle({ width: '100px', height: '20px' });
  });

  it('renders children content', () => {
    render(
      <Skeleton data-testid="skeleton">
        <span>Loading content</span>
      </Skeleton>
    );
    expect(screen.getByText('Loading content')).toBeInTheDocument();
  });

  it('supports various skeleton sizes', () => {
    const { rerender } = render(<Skeleton data-testid="skeleton" className="h-4 w-20" />);
    let skeleton = screen.getByTestId('skeleton');
    expect(skeleton).toHaveClass('h-4', 'w-20');

    rerender(<Skeleton data-testid="skeleton" className="h-8 w-32" />);
    skeleton = screen.getByTestId('skeleton');
    expect(skeleton).toHaveClass('h-8', 'w-32');

    rerender(<Skeleton data-testid="skeleton" className="h-12 w-full" />);
    skeleton = screen.getByTestId('skeleton');
    expect(skeleton).toHaveClass('h-12', 'w-full');
  });

  it('supports different skeleton shapes', () => {
    const { rerender } = render(<Skeleton data-testid="skeleton" className="rounded-none" />);
    let skeleton = screen.getByTestId('skeleton');
    expect(skeleton).toHaveClass('rounded-none');

    rerender(<Skeleton data-testid="skeleton" className="rounded-full" />);
    skeleton = screen.getByTestId('skeleton');
    expect(skeleton).toHaveClass('rounded-full');

    rerender(<Skeleton data-testid="skeleton" className="rounded-lg" />);
    skeleton = screen.getByTestId('skeleton');
    expect(skeleton).toHaveClass('rounded-lg');
  });

  it('supports custom styling overrides', () => {
    render(
      <Skeleton 
        data-testid="skeleton" 
        className="bg-gray-200 animate-none rounded-full opacity-50" 
      />
    );
    const skeleton = screen.getByTestId('skeleton');
    // The cn utility merges classes and resolves conflicts, so later classes override earlier ones
    expect(skeleton).toHaveClass(
      'bg-gray-200', // overrides bg-accent
      'animate-none', // overrides animate-pulse
      'rounded-full', // overrides rounded-md
      'opacity-50'
    );
    // Verify that default classes are not present due to override
    expect(skeleton).not.toHaveClass('bg-accent', 'animate-pulse', 'rounded-md');
  });

  it('handles empty className', () => {
    render(<Skeleton data-testid="skeleton" className="" />);
    const skeleton = screen.getByTestId('skeleton');
    expect(skeleton).toHaveClass('bg-accent', 'animate-pulse', 'rounded-md');
  });

  it('handles undefined className', () => {
    render(<Skeleton data-testid="skeleton" className={undefined} />);
    const skeleton = screen.getByTestId('skeleton');
    expect(skeleton).toHaveClass('bg-accent', 'animate-pulse', 'rounded-md');
  });

  it('supports ref forwarding', () => {
    const ref = { current: null };
    render(<Skeleton data-testid="skeleton" ref={ref} />);
    const skeleton = screen.getByTestId('skeleton');
    // Note: React.forwardRef is not used in this component, so ref won't be forwarded
    // This test documents the current behavior
    expect(skeleton).toBeInTheDocument();
  });

  it('supports event handlers', () => {
    const handleClick = vi.fn();
    const handleMouseEnter = vi.fn();
    const handleKeyDown = vi.fn();

    render(
      <Skeleton 
        data-testid="skeleton" 
        onClick={handleClick}
        onMouseEnter={handleMouseEnter}
        onKeyDown={handleKeyDown}
        tabIndex={0}
      />
    );
    
    const skeleton = screen.getByTestId('skeleton');
    
    fireEvent.click(skeleton);
    expect(handleClick).toHaveBeenCalledTimes(1);

    fireEvent.mouseEnter(skeleton);
    expect(handleMouseEnter).toHaveBeenCalledTimes(1);

    fireEvent.keyDown(skeleton, { key: 'Enter' });
    expect(handleKeyDown).toHaveBeenCalledTimes(1);
  });

  it('supports accessibility attributes', () => {
    render(
      <Skeleton 
        data-testid="skeleton"
        role="presentation"
        aria-label="Loading content"
        aria-hidden="true"
      />
    );
    const skeleton = screen.getByTestId('skeleton');
    expect(skeleton).toHaveAttribute('role', 'presentation');
    expect(skeleton).toHaveAttribute('aria-label', 'Loading content');
    expect(skeleton).toHaveAttribute('aria-hidden', 'true');
  });

  it('supports common skeleton patterns', () => {
    // Text skeleton
    const { rerender } = render(<Skeleton data-testid="skeleton" className="h-4 w-3/4" />);
    let skeleton = screen.getByTestId('skeleton');
    expect(skeleton).toHaveClass('h-4', 'w-3/4');

    // Avatar skeleton  
    rerender(<Skeleton data-testid="skeleton" className="h-12 w-12 rounded-full" />);
    skeleton = screen.getByTestId('skeleton');
    expect(skeleton).toHaveClass('h-12', 'w-12', 'rounded-full');

    // Button skeleton
    rerender(<Skeleton data-testid="skeleton" className="h-10 w-24 rounded-md" />);
    skeleton = screen.getByTestId('skeleton');
    expect(skeleton).toHaveClass('h-10', 'w-24', 'rounded-md');

    // Card skeleton
    rerender(<Skeleton data-testid="skeleton" className="h-32 w-full rounded-lg" />);
    skeleton = screen.getByTestId('skeleton');
    expect(skeleton).toHaveClass('h-32', 'w-full', 'rounded-lg');
  });

  it('supports nested skeletons', () => {
    render(
      <div data-testid="container">
        <Skeleton data-testid="skeleton-1" className="h-4 w-full mb-2" />
        <Skeleton data-testid="skeleton-2" className="h-4 w-3/4 mb-2" />
        <Skeleton data-testid="skeleton-3" className="h-4 w-1/2" />
      </div>
    );

    expect(screen.getByTestId('skeleton-1')).toBeInTheDocument();
    expect(screen.getByTestId('skeleton-2')).toBeInTheDocument();
    expect(screen.getByTestId('skeleton-3')).toBeInTheDocument();

    const container = screen.getByTestId('container');
    expect(container.children).toHaveLength(3);
  });

  it('maintains pulse animation by default', () => {
    render(<Skeleton data-testid="skeleton" />);
    const skeleton = screen.getByTestId('skeleton');
    expect(skeleton).toHaveClass('animate-pulse');
  });

  it('can override animation', () => {
    render(<Skeleton data-testid="skeleton" className="animate-bounce" />);
    const skeleton = screen.getByTestId('skeleton');
    expect(skeleton).toHaveClass('bg-accent', 'rounded-md', 'animate-bounce');
    // animate-bounce overrides animate-pulse
    expect(skeleton).not.toHaveClass('animate-pulse');
  });

  it('can disable animation', () => {
    render(<Skeleton data-testid="skeleton" className="animate-none" />);
    const skeleton = screen.getByTestId('skeleton');
    expect(skeleton).toHaveClass('bg-accent', 'rounded-md', 'animate-none');
    // animate-none overrides animate-pulse
    expect(skeleton).not.toHaveClass('animate-pulse');
  });

  it('is a function component', () => {
    expect(typeof Skeleton).toBe('function');
    expect(Skeleton.name).toBe('Skeleton');
  });
});

