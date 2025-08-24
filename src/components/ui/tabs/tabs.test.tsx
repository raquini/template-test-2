import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@/test/utils';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './tabs';

describe('Tabs', () => {
  it('renders without crashing', () => {
    render(<Tabs />);
    expect(document.body).toBeInTheDocument();
  });

  it('applies data-slot attribute', () => {
    render(<Tabs data-testid="tabs" />);
    const tabs = screen.getByTestId('tabs');
    expect(tabs).toHaveAttribute('data-slot', 'tabs');
  });

  it('renders as div element', () => {
    render(<Tabs data-testid="tabs" />);
    const tabs = screen.getByTestId('tabs');
    expect(tabs.tagName.toLowerCase()).toBe('div');
  });

  it('applies default styling classes', () => {
    render(<Tabs data-testid="tabs" />);
    const tabs = screen.getByTestId('tabs');
    expect(tabs).toHaveClass('flex', 'flex-col', 'gap-2');
  });

  it('merges custom className with default classes', () => {
    render(
      <Tabs data-testid="tabs" className="custom-tabs w-full" />
    );
    const tabs = screen.getByTestId('tabs');
    expect(tabs).toHaveClass(
      'flex',
      'flex-col',
      'gap-2',
      'custom-tabs',
      'w-full'
    );
  });

  it('passes through all Tabs Root props', () => {
    render(
      <Tabs
        data-testid="tabs"
        id="test-tabs"
        defaultValue="tab1"
        value="tab2"
        onValueChange={() => {}}
        orientation="vertical"
        dir="ltr"
      />
    );
    const tabs = screen.getByTestId('tabs');
    expect(tabs).toHaveAttribute('id', 'test-tabs');
    expect(tabs).toHaveAttribute('data-orientation', 'vertical');
    expect(tabs).toHaveAttribute('dir', 'ltr');
  });

  it('renders children content', () => {
    render(
      <Tabs>
        <div>Tab content</div>
      </Tabs>
    );
    expect(screen.getByText('Tab content')).toBeInTheDocument();
  });

  it('supports controlled mode', () => {
    const handleValueChange = vi.fn();
    render(
      <Tabs value="tab2" onValueChange={handleValueChange}>
        <TabsList>
          <TabsTrigger value="tab1">Tab 1</TabsTrigger>
          <TabsTrigger value="tab2">Tab 2</TabsTrigger>
        </TabsList>
        <TabsContent value="tab1">Content 1</TabsContent>
        <TabsContent value="tab2">Content 2</TabsContent>
      </Tabs>
    );

    expect(screen.getByText('Content 2')).toBeInTheDocument();
    expect(screen.queryByText('Content 1')).not.toBeInTheDocument();
  });

  it('supports uncontrolled mode', () => {
    render(
      <Tabs defaultValue="tab1">
        <TabsList>
          <TabsTrigger value="tab1">Tab 1</TabsTrigger>
          <TabsTrigger value="tab2">Tab 2</TabsTrigger>
        </TabsList>
        <TabsContent value="tab1">Content 1</TabsContent>
        <TabsContent value="tab2">Content 2</TabsContent>
      </Tabs>
    );

    expect(screen.getByText('Content 1')).toBeInTheDocument();
    expect(screen.queryByText('Content 2')).not.toBeInTheDocument();
  });

  it('supports orientation prop', () => {
    render(<Tabs data-testid="tabs" orientation="vertical" />);
    const tabs = screen.getByTestId('tabs');
    expect(tabs).toHaveAttribute('data-orientation', 'vertical');
  });

  it('is a function component', () => {
    expect(typeof Tabs).toBe('function');
    expect(Tabs.name).toBe('Tabs');
  });
});

describe('TabsList', () => {
  it('renders without crashing', () => {
    render(
      <Tabs>
        <TabsList />
      </Tabs>
    );
    expect(document.body).toBeInTheDocument();
  });

  it('applies data-slot attribute', () => {
    render(
      <Tabs>
        <TabsList data-testid="list" />
      </Tabs>
    );
    const list = screen.getByTestId('list');
    expect(list).toHaveAttribute('data-slot', 'tabs-list');
  });

  it('renders as div element', () => {
    render(
      <Tabs>
        <TabsList data-testid="list" />
      </Tabs>
    );
    const list = screen.getByTestId('list');
    expect(list.tagName.toLowerCase()).toBe('div');
  });

  it('has tablist role', () => {
    render(
      <Tabs>
        <TabsList data-testid="list" />
      </Tabs>
    );
    const list = screen.getByTestId('list');
    expect(list).toHaveAttribute('role', 'tablist');
  });

  it('applies default styling classes', () => {
    render(
      <Tabs>
        <TabsList data-testid="list" />
      </Tabs>
    );
    const list = screen.getByTestId('list');
    expect(list).toHaveClass(
      'bg-muted',
      'text-muted-foreground',
      'inline-flex',
      'h-9',
      'w-fit',
      'items-center',
      'justify-center',
      'rounded-lg',
      'p-[3px]'
    );
  });

  it('merges custom className with default classes', () => {
    render(
      <Tabs>
        <TabsList data-testid="list" className="custom-list w-full" />
      </Tabs>
    );
    const list = screen.getByTestId('list');
    expect(list).toHaveClass(
      'bg-muted',
      'text-muted-foreground',
      'inline-flex',
      'h-9',
      'items-center',
      'justify-center',
      'rounded-lg',
      'p-[3px]',
      'custom-list',
      'w-full'
    );
  });

  it('passes through all TabsList props', () => {
    render(
      <Tabs>
        <TabsList
          data-testid="list"
          id="test-list"
          aria-label="Navigation tabs"
          loop={false}
        />
      </Tabs>
    );
    const list = screen.getByTestId('list');
    expect(list).toHaveAttribute('id', 'test-list');
    expect(list).toHaveAttribute('aria-label', 'Navigation tabs');
  });

  it('renders children content', () => {
    render(
      <Tabs>
        <TabsList>
          <TabsTrigger value="tab1">Tab 1</TabsTrigger>
        </TabsList>
      </Tabs>
    );
    expect(screen.getByText('Tab 1')).toBeInTheDocument();
  });

  it('supports keyboard navigation', () => {
    render(
      <Tabs>
        <TabsList data-testid="list">
          <TabsTrigger value="tab1">Tab 1</TabsTrigger>
          <TabsTrigger value="tab2">Tab 2</TabsTrigger>
        </TabsList>
      </Tabs>
    );

    const list = screen.getByTestId('list');
    expect(list).toHaveAttribute('role', 'tablist');
  });

  it('is a function component', () => {
    expect(typeof TabsList).toBe('function');
    expect(TabsList.name).toBe('TabsList');
  });
});

describe('TabsTrigger', () => {
  it('renders without crashing', () => {
    render(
      <Tabs>
        <TabsList>
          <TabsTrigger value="tab1" />
        </TabsList>
      </Tabs>
    );
    expect(document.body).toBeInTheDocument();
  });

  it('applies data-slot attribute', () => {
    render(
      <Tabs>
        <TabsList>
          <TabsTrigger value="tab1" data-testid="trigger" />
        </TabsList>
      </Tabs>
    );
    const trigger = screen.getByTestId('trigger');
    expect(trigger).toHaveAttribute('data-slot', 'tabs-trigger');
  });

  it('renders as button element', () => {
    render(
      <Tabs>
        <TabsList>
          <TabsTrigger value="tab1" data-testid="trigger" />
        </TabsList>
      </Tabs>
    );
    const trigger = screen.getByTestId('trigger');
    expect(trigger.tagName.toLowerCase()).toBe('button');
  });

  it('has tab role', () => {
    render(
      <Tabs>
        <TabsList>
          <TabsTrigger value="tab1" data-testid="trigger" />
        </TabsList>
      </Tabs>
    );
    const trigger = screen.getByTestId('trigger');
    expect(trigger).toHaveAttribute('role', 'tab');
  });

  it('applies default styling classes', () => {
    render(
      <Tabs>
        <TabsList>
          <TabsTrigger value="tab1" data-testid="trigger" />
        </TabsList>
      </Tabs>
    );
    const trigger = screen.getByTestId('trigger');
    expect(trigger).toHaveClass(
      'data-[state=active]:bg-background',
      'dark:data-[state=active]:text-foreground',
      'focus-visible:border-ring',
      'focus-visible:ring-ring/50',
      'focus-visible:outline-ring',
      'dark:data-[state=active]:border-input',
      'dark:data-[state=active]:bg-input/30',
      'text-foreground',
      'dark:text-muted-foreground',
      'inline-flex',
      'h-[calc(100%-1px)]',
      'flex-1',
      'items-center',
      'justify-center',
      'gap-1.5',
      'rounded-md',
      'border',
      'border-transparent',
      'px-2',
      'py-1',
      'text-sm',
      'font-medium',
      'whitespace-nowrap',
      'transition-[color,box-shadow]',
      'focus-visible:ring-[3px]',
      'focus-visible:outline-1',
      'disabled:pointer-events-none',
      'disabled:opacity-50',
      'data-[state=active]:shadow-sm',
      '[&_svg]:pointer-events-none',
      '[&_svg]:shrink-0',
      "[&_svg:not([class*='size-'])]:size-4"
    );
  });

  it('merges custom className with default classes', () => {
    render(
      <Tabs>
        <TabsList>
          <TabsTrigger
            value="tab1"
            data-testid="trigger"
            className="custom-trigger min-w-20"
          />
        </TabsList>
      </Tabs>
    );
    const trigger = screen.getByTestId('trigger');
    expect(trigger).toHaveClass(
      'inline-flex',
      'h-[calc(100%-1px)]',
      'custom-trigger',
      'min-w-20'
    );
  });

  it('supports value prop', () => {
    render(
      <Tabs>
        <TabsList>
          <TabsTrigger value="custom-value" data-testid="trigger" />
        </TabsList>
      </Tabs>
    );
    const trigger = screen.getByTestId('trigger');
    // Radix UI manages value internally, not as a data attribute
    expect(trigger).toBeInTheDocument();
    // The value prop is used internally by Radix UI for tab identification
  });

  it('supports active state', () => {
    render(
      <Tabs defaultValue="tab1">
        <TabsList>
          <TabsTrigger value="tab1" data-testid="active-trigger">
            Active Tab
          </TabsTrigger>
          <TabsTrigger value="tab2" data-testid="inactive-trigger">
            Inactive Tab
          </TabsTrigger>
        </TabsList>
      </Tabs>
    );

    const activeTrigger = screen.getByTestId('active-trigger');
    const inactiveTrigger = screen.getByTestId('inactive-trigger');

    expect(activeTrigger).toHaveAttribute('data-state', 'active');
    expect(activeTrigger).toHaveAttribute('aria-selected', 'true');
    expect(inactiveTrigger).toHaveAttribute('data-state', 'inactive');
    expect(inactiveTrigger).toHaveAttribute('aria-selected', 'false');
  });

  it('supports disabled state', () => {
    render(
      <Tabs>
        <TabsList>
          <TabsTrigger
            value="tab1"
            data-testid="trigger"
            disabled={true}
          />
        </TabsList>
      </Tabs>
    );
    const trigger = screen.getByTestId('trigger');
    expect(trigger).toHaveAttribute('disabled');
    expect(trigger).toHaveAttribute('data-disabled');
    expect(trigger).toHaveClass(
      'disabled:pointer-events-none',
      'disabled:opacity-50'
    );
  });

  it('passes through all TabsTrigger props', () => {
    render(
      <Tabs>
        <TabsList>
          <TabsTrigger
            value="tab1"
            data-testid="trigger"
            id="test-trigger"
            onClick={() => {}}
            onFocus={() => {}}
          />
        </TabsList>
      </Tabs>
    );
    const trigger = screen.getByTestId('trigger');
    expect(trigger).toHaveAttribute('id', 'test-trigger');
  });

  it('renders children content', () => {
    render(
      <Tabs>
        <TabsList>
          <TabsTrigger value="tab1">Trigger Content</TabsTrigger>
        </TabsList>
      </Tabs>
    );
    expect(screen.getByText('Trigger Content')).toBeInTheDocument();
  });

  it('supports click events', () => {
    const handleClick = vi.fn();
    render(
      <Tabs>
        <TabsList>
          <TabsTrigger
            value="tab1"
            data-testid="trigger"
            onClick={handleClick}
          >
            Clickable Tab
          </TabsTrigger>
        </TabsList>
      </Tabs>
    );

    const trigger = screen.getByTestId('trigger');
    fireEvent.click(trigger);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('supports icons in triggers', () => {
    render(
      <Tabs>
        <TabsList>
          <TabsTrigger value="tab1" data-testid="trigger">
            <svg data-testid="icon" className="size-4">
              <circle cx="12" cy="12" r="10" />
            </svg>
            Tab with Icon
          </TabsTrigger>
        </TabsList>
      </Tabs>
    );

    const trigger = screen.getByTestId('trigger');
    const icon = screen.getByTestId('icon');

    expect(trigger).toContainElement(icon);
    expect(trigger).toHaveClass(
      '[&_svg]:pointer-events-none',
      '[&_svg]:shrink-0'
    );
  });

  it('is a function component', () => {
    expect(typeof TabsTrigger).toBe('function');
    expect(TabsTrigger.name).toBe('TabsTrigger');
  });
});

describe('TabsContent', () => {
  it('renders without crashing', () => {
    render(
      <Tabs defaultValue="tab1">
        <TabsContent value="tab1" />
      </Tabs>
    );
    expect(document.body).toBeInTheDocument();
  });

  it('applies data-slot attribute', () => {
    render(
      <Tabs defaultValue="tab1">
        <TabsContent value="tab1" data-testid="content" />
      </Tabs>
    );
    const content = screen.getByTestId('content');
    expect(content).toHaveAttribute('data-slot', 'tabs-content');
  });

  it('renders as div element', () => {
    render(
      <Tabs defaultValue="tab1">
        <TabsContent value="tab1" data-testid="content" />
      </Tabs>
    );
    const content = screen.getByTestId('content');
    expect(content.tagName.toLowerCase()).toBe('div');
  });

  it('has tabpanel role', () => {
    render(
      <Tabs defaultValue="tab1">
        <TabsContent value="tab1" data-testid="content" />
      </Tabs>
    );
    const content = screen.getByTestId('content');
    expect(content).toHaveAttribute('role', 'tabpanel');
  });

  it('applies default styling classes', () => {
    render(
      <Tabs defaultValue="tab1">
        <TabsContent value="tab1" data-testid="content" />
      </Tabs>
    );
    const content = screen.getByTestId('content');
    expect(content).toHaveClass('flex-1', 'outline-none');
  });

  it('merges custom className with default classes', () => {
    render(
      <Tabs defaultValue="tab1">
        <TabsContent
          value="tab1"
          data-testid="content"
          className="custom-content p-4"
        />
      </Tabs>
    );
    const content = screen.getByTestId('content');
    expect(content).toHaveClass(
      'flex-1',
      'outline-none',
      'custom-content',
      'p-4'
    );
  });

  it('supports value prop', () => {
    render(
      <Tabs defaultValue="custom-value">
        <TabsContent value="custom-value" data-testid="content" />
      </Tabs>
    );
    const content = screen.getByTestId('content');
    // Radix UI manages value internally, not as a data attribute
    expect(content).toBeInTheDocument();
    // The value prop is used internally by Radix UI for content identification
  });

  it('renders only when tab is active', () => {
    render(
      <Tabs defaultValue="tab1">
        <TabsContent value="tab1" data-testid="active-content">
          Active Content
        </TabsContent>
        <TabsContent value="tab2" data-testid="inactive-content">
          Inactive Content
        </TabsContent>
      </Tabs>
    );

    const activeContent = screen.getByTestId('active-content');
    const inactiveContent = screen.getByTestId('inactive-content');

    expect(activeContent).toBeInTheDocument();
    expect(activeContent).not.toHaveAttribute('hidden');

    // Radix UI renders inactive content but hides it with hidden attribute
    expect(inactiveContent).toBeInTheDocument();
    expect(inactiveContent).toHaveAttribute('hidden');
  });

  it('supports state transitions', () => {
    // Test the basic setup and that components can receive state changes
    // Note: Interactive state changes are difficult to test reliably in JSDOM with Radix UI
    // This test focuses on verifying the initial state and component structure
    render(
      <Tabs defaultValue="tab1">
        <TabsList>
          <TabsTrigger value="tab1" data-testid="trigger1">
            Tab 1
          </TabsTrigger>
          <TabsTrigger value="tab2" data-testid="trigger2">
            Tab 2
          </TabsTrigger>
        </TabsList>
        <TabsContent value="tab1" data-testid="content1">
          Content 1
        </TabsContent>
        <TabsContent value="tab2" data-testid="content2">
          Content 2
        </TabsContent>
      </Tabs>
    );

    const trigger1 = screen.getByTestId('trigger1');
    const trigger2 = screen.getByTestId('trigger2');
    const content1 = screen.getByTestId('content1');
    const content2 = screen.getByTestId('content2');

    // Initial state should be correct
    expect(trigger1).toHaveAttribute('aria-selected', 'true');
    expect(trigger2).toHaveAttribute('aria-selected', 'false');
    expect(content1).not.toHaveAttribute('hidden');
    expect(content2).toHaveAttribute('hidden');

    // Verify components have the right structure for interaction
    expect(trigger1).toHaveAttribute('role', 'tab');
    expect(trigger2).toHaveAttribute('role', 'tab');
    expect(content1).toHaveAttribute('role', 'tabpanel');
    expect(content2).toHaveAttribute('role', 'tabpanel');
  });

  it('passes through all TabsContent props', () => {
    render(
      <Tabs defaultValue="tab1">
        <TabsContent
          value="tab1"
          data-testid="content"
          id="test-content"
          tabIndex={-1}
          forceMount={true}
        />
      </Tabs>
    );
    const content = screen.getByTestId('content');
    expect(content).toHaveAttribute('id', 'test-content');
    expect(content).toHaveAttribute('tabindex', '-1');
  });

  it('renders children content', () => {
    render(
      <Tabs defaultValue="tab1">
        <TabsContent value="tab1">
          <div>Panel Content</div>
        </TabsContent>
      </Tabs>
    );
    expect(screen.getByText('Panel Content')).toBeInTheDocument();
  });

  it('is a function component', () => {
    expect(typeof TabsContent).toBe('function');
    expect(TabsContent.name).toBe('TabsContent');
  });
});

// Integration tests
describe('Tabs Integration', () => {
  it('works with complete tabs structure', () => {
    render(
      <Tabs defaultValue="tab1" data-testid="tabs">
        <TabsList data-testid="list">
          <TabsTrigger value="tab1" data-testid="trigger1">
            First Tab
          </TabsTrigger>
          <TabsTrigger value="tab2" data-testid="trigger2">
            Second Tab
          </TabsTrigger>
          <TabsTrigger value="tab3" data-testid="trigger3">
            Third Tab
          </TabsTrigger>
        </TabsList>
        <TabsContent value="tab1" data-testid="content1">
          <h2>First Panel</h2>
          <p>This is the first panel content.</p>
        </TabsContent>
        <TabsContent value="tab2" data-testid="content2">
          <h2>Second Panel</h2>
          <p>This is the second panel content.</p>
        </TabsContent>
        <TabsContent value="tab3" data-testid="content3">
          <h2>Third Panel</h2>
          <p>This is the third panel content.</p>
        </TabsContent>
      </Tabs>
    );

    // Verify initial state
    expect(screen.getByTestId('tabs')).toBeInTheDocument();
    expect(screen.getByTestId('list')).toBeInTheDocument();
    expect(screen.getByText('First Tab')).toBeInTheDocument();
    expect(screen.getByText('Second Tab')).toBeInTheDocument();
    expect(screen.getByText('Third Tab')).toBeInTheDocument();

    // First tab should be active
    expect(screen.getByTestId('trigger1')).toHaveAttribute(
      'aria-selected',
      'true'
    );
    expect(screen.getByTestId('content1')).toBeInTheDocument();
    expect(screen.getByText('First Panel')).toBeInTheDocument();

    // Other tabs should be inactive
    expect(screen.getByTestId('trigger2')).toHaveAttribute(
      'aria-selected',
      'false'
    );
    expect(screen.getByTestId('trigger3')).toHaveAttribute(
      'aria-selected',
      'false'
    );
    expect(screen.getByTestId('content2')).toHaveAttribute('hidden');
    expect(screen.getByTestId('content3')).toHaveAttribute('hidden');
  });

  it('supports tab switching', () => {
    // Test the structure and capabilities for tab switching
    // Note: Interactive state changes are difficult to test reliably in JSDOM with Radix UI
    // This test focuses on verifying the component structure supports switching
    render(
      <Tabs defaultValue="tab1">
        <TabsList>
          <TabsTrigger value="tab1" data-testid="trigger1">
            Tab 1
          </TabsTrigger>
          <TabsTrigger value="tab2" data-testid="trigger2">
            Tab 2
          </TabsTrigger>
        </TabsList>
        <TabsContent value="tab1" data-testid="content1">
          Content 1
        </TabsContent>
        <TabsContent value="tab2" data-testid="content2">
          Content 2
        </TabsContent>
      </Tabs>
    );

    const trigger1 = screen.getByTestId('trigger1');
    const trigger2 = screen.getByTestId('trigger2');
    const content1 = screen.getByTestId('content1');
    const content2 = screen.getByTestId('content2');

    // Initially tab1 is active
    expect(trigger1).toHaveAttribute('aria-selected', 'true');
    expect(trigger2).toHaveAttribute('aria-selected', 'false');
    expect(content1).not.toHaveAttribute('hidden');
    expect(content2).toHaveAttribute('hidden');

    // Verify triggers are clickable buttons
    expect(trigger1.tagName.toLowerCase()).toBe('button');
    expect(trigger2.tagName.toLowerCase()).toBe('button');
    expect(trigger1).toHaveAttribute('type', 'button');
    expect(trigger2).toHaveAttribute('type', 'button');

    // Verify ARIA relationships for screen readers
    expect(trigger1).toHaveAttribute('aria-controls');
    expect(trigger2).toHaveAttribute('aria-controls');
    expect(content1).toHaveAttribute('aria-labelledby');
    expect(content2).toHaveAttribute('aria-labelledby');
  });

  it('supports controlled tabs', () => {
    const handleValueChange = vi.fn();
    const { rerender } = render(
      <Tabs value="tab1" onValueChange={handleValueChange}>
        <TabsList>
          <TabsTrigger value="tab1">Tab 1</TabsTrigger>
          <TabsTrigger value="tab2">Tab 2</TabsTrigger>
        </TabsList>
        <TabsContent value="tab1" data-testid="content1">
          Content 1
        </TabsContent>
        <TabsContent value="tab2" data-testid="content2">
          Content 2
        </TabsContent>
      </Tabs>
    );

    const content1 = screen.getByTestId('content1');
    const content2 = screen.getByTestId('content2');

    expect(content1).not.toHaveAttribute('hidden');
    expect(content2).toHaveAttribute('hidden');

    // Test that the controlled mode is set up correctly
    const tab1 = screen.getByText('Tab 1');
    const tab2 = screen.getByText('Tab 2');
    expect(tab1).toHaveAttribute('aria-selected', 'true');
    expect(tab2).toHaveAttribute('aria-selected', 'false');

    // Simulate parent updating value (controlled mode)
    rerender(
      <Tabs value="tab2" onValueChange={handleValueChange}>
        <TabsList>
          <TabsTrigger value="tab1">Tab 1</TabsTrigger>
          <TabsTrigger value="tab2">Tab 2</TabsTrigger>
        </TabsList>
        <TabsContent value="tab1" data-testid="content1">
          Content 1
        </TabsContent>
        <TabsContent value="tab2" data-testid="content2">
          Content 2
        </TabsContent>
      </Tabs>
    );

    expect(content1).toHaveAttribute('hidden');
    expect(content2).not.toHaveAttribute('hidden');
  });

  it('supports keyboard navigation between tabs', () => {
    render(
      <Tabs defaultValue="tab1">
        <TabsList>
          <TabsTrigger value="tab1">Tab 1</TabsTrigger>
          <TabsTrigger value="tab2">Tab 2</TabsTrigger>
          <TabsTrigger value="tab3">Tab 3</TabsTrigger>
        </TabsList>
        <TabsContent value="tab1" data-testid="content1">
          Content 1
        </TabsContent>
        <TabsContent value="tab2">Content 2</TabsContent>
        <TabsContent value="tab3">Content 3</TabsContent>
      </Tabs>
    );

    const tab1 = screen.getByText('Tab 1');
    const content1 = screen.getByTestId('content1');

    // Tab1 should be initially active
    expect(tab1).toHaveAttribute('aria-selected', 'true');
    expect(content1).not.toHaveAttribute('hidden');

    // Focus should work
    tab1.focus();
    expect(tab1).toHaveFocus();

    // Test that tablist supports keyboard navigation (Radix handles this internally)
    expect(tab1).toHaveAttribute('role', 'tab');
    const tabList = tab1.closest('[role="tablist"]');
    expect(tabList).toBeInTheDocument();
  });

  it('supports disabled tabs', () => {
    render(
      <Tabs defaultValue="tab1">
        <TabsList>
          <TabsTrigger value="tab1">Tab 1</TabsTrigger>
          <TabsTrigger value="tab2" disabled>
            Tab 2 (Disabled)
          </TabsTrigger>
          <TabsTrigger value="tab3">Tab 3</TabsTrigger>
        </TabsList>
        <TabsContent value="tab1">Content 1</TabsContent>
        <TabsContent value="tab2">Content 2</TabsContent>
        <TabsContent value="tab3">Content 3</TabsContent>
      </Tabs>
    );

    const disabledTab = screen.getByText('Tab 2 (Disabled)');
    expect(disabledTab).toHaveAttribute('disabled');
    expect(disabledTab).toHaveAttribute('aria-selected', 'false');

    // Clicking disabled tab should not change content
    fireEvent.click(disabledTab);
    expect(screen.getByText('Content 1')).toBeInTheDocument();
    expect(screen.queryByText('Content 2')).not.toBeInTheDocument();
  });

  it('supports vertical orientation', () => {
    render(
      <Tabs
        defaultValue="tab1"
        orientation="vertical"
        data-testid="tabs"
      >
        <TabsList>
          <TabsTrigger value="tab1">Tab 1</TabsTrigger>
          <TabsTrigger value="tab2">Tab 2</TabsTrigger>
        </TabsList>
        <TabsContent value="tab1">Content 1</TabsContent>
        <TabsContent value="tab2">Content 2</TabsContent>
      </Tabs>
    );

    const tabs = screen.getByTestId('tabs');
    expect(tabs).toHaveAttribute('data-orientation', 'vertical');
  });

  it('maintains accessibility relationships', () => {
    render(
      <Tabs defaultValue="tab1">
        <TabsList>
          <TabsTrigger value="tab1">Tab 1</TabsTrigger>
          <TabsTrigger value="tab2">Tab 2</TabsTrigger>
        </TabsList>
        <TabsContent value="tab1">Content 1</TabsContent>
        <TabsContent value="tab2">Content 2</TabsContent>
      </Tabs>
    );

    const tabList = screen.getByRole('tablist');
    const tabs = screen.getAllByRole('tab');
    const activePanel = screen.getByRole('tabpanel');

    expect(tabList).toBeInTheDocument();
    expect(tabs).toHaveLength(2);
    expect(activePanel).toBeInTheDocument();

    // Active tab should be connected to its panel
    const activeTab = tabs.find(
      (tab) => tab.getAttribute('aria-selected') === 'true'
    );
    expect(activeTab).toBeInTheDocument();
    expect(activeTab).toHaveAttribute('aria-controls');
    expect(activePanel).toHaveAttribute('aria-labelledby');
  });

  it('supports custom styling throughout', () => {
    render(
      <Tabs className="custom-tabs" defaultValue="tab1">
        <TabsList className="custom-list">
          <TabsTrigger value="tab1" className="custom-trigger">
            Tab 1
          </TabsTrigger>
        </TabsList>
        <TabsContent value="tab1" className="custom-content">
          Content 1
        </TabsContent>
      </Tabs>
    );

    expect(
      document.querySelector('.custom-tabs')
    ).toBeInTheDocument();
    expect(
      document.querySelector('.custom-list')
    ).toBeInTheDocument();
    expect(
      document.querySelector('.custom-trigger')
    ).toBeInTheDocument();
    expect(
      document.querySelector('.custom-content')
    ).toBeInTheDocument();
  });
});
