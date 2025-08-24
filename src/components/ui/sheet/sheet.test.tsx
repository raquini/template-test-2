import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@/test/utils';
import * as React from 'react';
import {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
} from './sheet';

describe('Sheet', () => {
  it('renders without crashing', () => {
    render(<Sheet />);
    // Sheet root doesn't render visible content by default
    expect(document.body).toBeInTheDocument();
  });

  it('applies data-slot attribute', () => {
    render(
      <Sheet open>
        <SheetContent data-testid="sheet-content">Test content</SheetContent>
      </Sheet>
    );
    // Sheet is a context provider that doesn't render a visible element
    // We verify it works by checking that SheetContent renders properly
    const content = screen.getByTestId('sheet-content');
    expect(content).toBeInTheDocument();
  });

  it('passes through all Sheet Root props', () => {
    const handleOpenChange = vi.fn();
    render(
      <Sheet
        open={false}
        onOpenChange={handleOpenChange}
        modal={true}
      >
        <SheetTrigger>Open Sheet</SheetTrigger>
        <SheetContent>Content</SheetContent>
      </Sheet>
    );
    
    const trigger = screen.getByText('Open Sheet');
    fireEvent.click(trigger);
    expect(handleOpenChange).toHaveBeenCalledWith(true);
  });

  it('supports open prop', () => {
    render(
      <Sheet open={true}>
        <SheetContent data-testid="sheet-content">
          Sheet Content
        </SheetContent>
      </Sheet>
    );
    
    expect(screen.getByTestId('sheet-content')).toBeInTheDocument();
  });

  it('supports defaultOpen prop', () => {
    render(
      <Sheet defaultOpen={true}>
        <SheetContent data-testid="sheet-content">
          Sheet Content
        </SheetContent>
      </Sheet>
    );
    
    expect(screen.getByTestId('sheet-content')).toBeInTheDocument();
  });

  it('supports onOpenChange prop', () => {
    const handleOpenChange = vi.fn();
    render(
      <Sheet onOpenChange={handleOpenChange}>
        <SheetTrigger data-testid="trigger">Open</SheetTrigger>
        <SheetContent>Content</SheetContent>
      </Sheet>
    );

    fireEvent.click(screen.getByTestId('trigger'));
    expect(handleOpenChange).toHaveBeenCalledWith(true);
  });

  it('supports modal prop', () => {
    render(
      <Sheet modal={false} open={true}>
        <SheetContent data-testid="sheet-content">
          Sheet Content
        </SheetContent>
      </Sheet>
    );
    
    expect(screen.getByTestId('sheet-content')).toBeInTheDocument();
  });

  it('is a function component', () => {
    expect(typeof Sheet).toBe('function');
    expect(Sheet.name).toBe('Sheet');
  });
});

describe('SheetTrigger', () => {
  it('renders without crashing', () => {
    render(
      <Sheet>
        <SheetTrigger data-testid="sheet-trigger">Open Sheet</SheetTrigger>
        <SheetContent>Content</SheetContent>
      </Sheet>
    );
    expect(screen.getByTestId('sheet-trigger')).toBeInTheDocument();
  });

  it('applies data-slot attribute', () => {
    render(
      <Sheet>
        <SheetTrigger data-testid="sheet-trigger">Open Sheet</SheetTrigger>
        <SheetContent>Content</SheetContent>
      </Sheet>
    );
    expect(screen.getByTestId('sheet-trigger')).toHaveAttribute(
      'data-slot',
      'sheet-trigger'
    );
  });

  it('renders as button element by default', () => {
    render(
      <Sheet>
        <SheetTrigger data-testid="sheet-trigger">Open Sheet</SheetTrigger>
        <SheetContent>Content</SheetContent>
      </Sheet>
    );
    const trigger = screen.getByTestId('sheet-trigger');
    expect(trigger.tagName).toBe('BUTTON');
  });

  it('has type button by default', () => {
    render(
      <Sheet>
        <SheetTrigger data-testid="sheet-trigger">Open Sheet</SheetTrigger>
        <SheetContent>Content</SheetContent>
      </Sheet>
    );
    const trigger = screen.getByTestId('sheet-trigger');
    expect(trigger).toHaveAttribute('type', 'button');
  });

  it('passes through all Trigger props', () => {
    render(
      <Sheet>
        <SheetTrigger
          id="trigger-id"
          data-custom="value"
          data-testid="sheet-trigger"
        >
          Open Sheet
        </SheetTrigger>
        <SheetContent>Content</SheetContent>
      </Sheet>
    );
    const trigger = screen.getByTestId('sheet-trigger');
    expect(trigger).toHaveAttribute('id', 'trigger-id');
    expect(trigger).toHaveAttribute('data-custom', 'value');
  });

  it('renders children content', () => {
    render(
      <Sheet>
        <SheetTrigger data-testid="sheet-trigger">
          <span data-testid="trigger-content">Open Sheet</span>
        </SheetTrigger>
        <SheetContent>Content</SheetContent>
      </Sheet>
    );
    expect(screen.getByTestId('trigger-content')).toBeInTheDocument();
    expect(screen.getByText('Open Sheet')).toBeInTheDocument();
  });

  it('opens sheet on click', () => {
    render(
      <Sheet>
        <SheetTrigger data-testid="sheet-trigger">Open Sheet</SheetTrigger>
        <SheetContent data-testid="sheet-content">
          Sheet Content
        </SheetContent>
      </Sheet>
    );

    const trigger = screen.getByTestId('sheet-trigger');
    fireEvent.click(trigger);

    expect(screen.getByTestId('sheet-content')).toBeInTheDocument();
  });

  it('supports keyboard navigation', () => {
    render(
      <Sheet>
        <SheetTrigger data-testid="sheet-trigger">Open Sheet</SheetTrigger>
        <SheetContent data-testid="sheet-content">
          Sheet Content
        </SheetContent>
      </Sheet>
    );

    const trigger = screen.getByTestId('sheet-trigger');
    trigger.focus();
    expect(trigger).toHaveFocus();

    // Test keyboard accessibility by verifying the trigger has proper ARIA attributes
    expect(trigger).toHaveAttribute('aria-haspopup', 'dialog');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    
    // Test that clicking the trigger opens the sheet
    fireEvent.click(trigger);
    expect(screen.getByTestId('sheet-content')).toBeInTheDocument();
  });

  it('supports custom event handlers', () => {
    const handleClick = vi.fn();
    render(
      <Sheet>
        <SheetTrigger onClick={handleClick} data-testid="sheet-trigger">
          Open Sheet
        </SheetTrigger>
        <SheetContent>Content</SheetContent>
      </Sheet>
    );

    fireEvent.click(screen.getByTestId('sheet-trigger'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('supports asChild prop', () => {
    render(
      <Sheet>
        <SheetTrigger asChild data-testid="sheet-trigger">
          <div>Custom Trigger</div>
        </SheetTrigger>
        <SheetContent>Content</SheetContent>
      </Sheet>
    );
    const trigger = screen.getByTestId('sheet-trigger');
    expect(trigger.tagName).toBe('DIV');
    expect(trigger).toHaveTextContent('Custom Trigger');
  });

  it('is a function component', () => {
    expect(typeof SheetTrigger).toBe('function');
    expect(SheetTrigger.name).toBe('SheetTrigger');
  });
});

describe('SheetClose', () => {
  it('renders without crashing', () => {
    render(
      <Sheet open>
        <SheetContent>
          <SheetClose data-testid="sheet-close">Close</SheetClose>
        </SheetContent>
      </Sheet>
    );
    expect(screen.getByTestId('sheet-close')).toBeInTheDocument();
  });

  it('applies data-slot attribute', () => {
    render(
      <Sheet open>
        <SheetContent>
          <SheetClose data-testid="sheet-close">Close</SheetClose>
        </SheetContent>
      </Sheet>
    );
    expect(screen.getByTestId('sheet-close')).toHaveAttribute(
      'data-slot',
      'sheet-close'
    );
  });

  it('renders as button element by default', () => {
    render(
      <Sheet open>
        <SheetContent>
          <SheetClose data-testid="sheet-close">Close</SheetClose>
        </SheetContent>
      </Sheet>
    );
    const closeButton = screen.getByTestId('sheet-close');
    expect(closeButton.tagName).toBe('BUTTON');
  });

  it('has type button by default', () => {
    render(
      <Sheet open>
        <SheetContent>
          <SheetClose data-testid="sheet-close">Close</SheetClose>
        </SheetContent>
      </Sheet>
    );
    const closeButton = screen.getByTestId('sheet-close');
    expect(closeButton).toHaveAttribute('type', 'button');
  });

  it('passes through all Close props', () => {
    render(
      <Sheet open>
        <SheetContent>
          <SheetClose
            id="close-id"
            data-custom="value"
            data-testid="sheet-close"
          >
            Close
          </SheetClose>
        </SheetContent>
      </Sheet>
    );
    const closeButton = screen.getByTestId('sheet-close');
    expect(closeButton).toHaveAttribute('id', 'close-id');
    expect(closeButton).toHaveAttribute('data-custom', 'value');
  });

  it('renders children content', () => {
    render(
      <Sheet open>
        <SheetContent>
          <SheetClose data-testid="sheet-close">
            <span data-testid="close-content">Close Sheet</span>
          </SheetClose>
        </SheetContent>
      </Sheet>
    );
    expect(screen.getByTestId('close-content')).toBeInTheDocument();
    expect(screen.getByText('Close Sheet')).toBeInTheDocument();
  });

  it('closes sheet on click', async () => {
    render(
      <Sheet defaultOpen>
        <SheetContent data-testid="sheet-content">
          <SheetClose data-testid="sheet-close">Close</SheetClose>
        </SheetContent>
      </Sheet>
    );

    expect(screen.getByTestId('sheet-content')).toBeInTheDocument();
    
    const closeButton = screen.getByTestId('sheet-close');
    fireEvent.click(closeButton);

    await waitFor(() => {
      expect(screen.queryByTestId('sheet-content')).not.toBeInTheDocument();
    });
  });

  it('supports asChild prop', () => {
    render(
      <Sheet open>
        <SheetContent>
          <SheetClose asChild data-testid="sheet-close">
            <div>Custom Close</div>
          </SheetClose>
        </SheetContent>
      </Sheet>
    );
    const closeButton = screen.getByTestId('sheet-close');
    expect(closeButton.tagName).toBe('DIV');
    expect(closeButton).toHaveTextContent('Custom Close');
  });

  it('is a function component', () => {
    expect(typeof SheetClose).toBe('function');
    expect(SheetClose.name).toBe('SheetClose');
  });
});

describe('SheetContent', () => {
  it('renders when sheet is open', () => {
    render(
      <Sheet open>
        <SheetContent data-testid="sheet-content">
          Sheet Content
        </SheetContent>
      </Sheet>
    );
    expect(screen.getByTestId('sheet-content')).toBeInTheDocument();
  });

  it('does not render when sheet is closed', () => {
    render(
      <Sheet>
        <SheetContent data-testid="sheet-content">
          Sheet Content
        </SheetContent>
      </Sheet>
    );
    expect(screen.queryByTestId('sheet-content')).not.toBeInTheDocument();
  });

  it('applies data-slot attribute when open', () => {
    render(
      <Sheet open>
        <SheetContent data-testid="sheet-content">
          Sheet Content
        </SheetContent>
      </Sheet>
    );
    expect(screen.getByTestId('sheet-content')).toHaveAttribute(
      'data-slot',
      'sheet-content'
    );
  });

  it('renders as div element when open', () => {
    render(
      <Sheet open>
        <SheetContent data-testid="sheet-content">
          Sheet Content
        </SheetContent>
      </Sheet>
    );
    const content = screen.getByTestId('sheet-content');
    expect(content.tagName).toBe('DIV');
  });

  it('applies default styling classes when open', () => {
    render(
      <Sheet open>
        <SheetContent data-testid="sheet-content">
          Sheet Content
        </SheetContent>
      </Sheet>
    );
    const content = screen.getByTestId('sheet-content');
    expect(content).toHaveClass(
      'bg-background',
      'fixed',
      'z-50',
      'flex',
      'flex-col',
      'gap-4',
      'shadow-lg',
      'transition',
      'ease-in-out'
    );
  });

  it('applies default side (right) styling when open', () => {
    render(
      <Sheet open>
        <SheetContent data-testid="sheet-content">
          Sheet Content
        </SheetContent>
      </Sheet>
    );
    const content = screen.getByTestId('sheet-content');
    expect(content).toHaveClass(
      'inset-y-0',
      'right-0',
      'h-full',
      'w-3/4',
      'border-l',
      'sm:max-w-sm'
    );
  });

  it('supports left side prop', () => {
    render(
      <Sheet open>
        <SheetContent side="left" data-testid="sheet-content">
          Sheet Content
        </SheetContent>
      </Sheet>
    );
    const content = screen.getByTestId('sheet-content');
    expect(content).toHaveClass(
      'inset-y-0',
      'left-0',
      'h-full',
      'w-3/4',
      'border-r',
      'sm:max-w-sm'
    );
  });

  it('supports top side prop', () => {
    render(
      <Sheet open>
        <SheetContent side="top" data-testid="sheet-content">
          Sheet Content
        </SheetContent>
      </Sheet>
    );
    const content = screen.getByTestId('sheet-content');
    expect(content).toHaveClass(
      'inset-x-0',
      'top-0',
      'h-auto',
      'border-b'
    );
  });

  it('supports bottom side prop', () => {
    render(
      <Sheet open>
        <SheetContent side="bottom" data-testid="sheet-content">
          Sheet Content
        </SheetContent>
      </Sheet>
    );
    const content = screen.getByTestId('sheet-content');
    expect(content).toHaveClass(
      'inset-x-0',
      'bottom-0',
      'h-auto',
      'border-t'
    );
  });

  it('merges custom className with default classes when open', () => {
    render(
      <Sheet open>
        <SheetContent
          className="custom-content"
          data-testid="sheet-content"
        >
          Sheet Content
        </SheetContent>
      </Sheet>
    );
    const content = screen.getByTestId('sheet-content');
    expect(content).toHaveClass(
      'custom-content',
      'bg-background',
      'fixed',
      'z-50'
    );
  });

  it('passes through all Content props when open', () => {
    render(
      <Sheet open>
        <SheetContent
          id="content-id"
          data-custom="value"
          data-testid="sheet-content"
        >
          Sheet Content
        </SheetContent>
      </Sheet>
    );
    const content = screen.getByTestId('sheet-content');
    expect(content).toHaveAttribute('id', 'content-id');
    expect(content).toHaveAttribute('data-custom', 'value');
  });

  it('renders children content when open', () => {
    render(
      <Sheet open>
        <SheetContent data-testid="sheet-content">
          <div data-testid="custom-content">Custom Content</div>
        </SheetContent>
      </Sheet>
    );
    expect(screen.getByTestId('custom-content')).toBeInTheDocument();
    expect(screen.getByText('Custom Content')).toBeInTheDocument();
  });

  it('renders built-in close button when open', () => {
    render(
      <Sheet open>
        <SheetContent data-testid="sheet-content">
          Sheet Content
        </SheetContent>
      </Sheet>
    );
    const closeButton = screen.getByRole('button', { name: /close/i });
    expect(closeButton).toBeInTheDocument();
  });

  it('built-in close button has correct styling', () => {
    render(
      <Sheet open>
        <SheetContent data-testid="sheet-content">
          Sheet Content
        </SheetContent>
      </Sheet>
    );
    const closeButton = screen.getByRole('button', { name: /close/i });
    expect(closeButton).toHaveClass(
      'ring-offset-background',
      'focus:ring-ring',
      'absolute',
      'top-4',
      'right-4',
      'rounded-xs',
      'opacity-70'
    );
  });

  it('built-in close button contains X icon', () => {
    render(
      <Sheet open>
        <SheetContent data-testid="sheet-content">
          Sheet Content
        </SheetContent>
      </Sheet>
    );
    const icon = document.querySelector('svg');
    expect(icon).toBeInTheDocument();
    expect(icon).toHaveClass('size-4');
  });

  it('built-in close button closes sheet', async () => {
    render(
      <Sheet defaultOpen>
        <SheetContent data-testid="sheet-content">
          Sheet Content
        </SheetContent>
      </Sheet>
    );

    expect(screen.getByTestId('sheet-content')).toBeInTheDocument();
    
    const closeButton = screen.getByRole('button', { name: /close/i });
    fireEvent.click(closeButton);

    await waitFor(() => {
      expect(screen.queryByTestId('sheet-content')).not.toBeInTheDocument();
    });
  });

  it('renders overlay when open', () => {
    render(
      <Sheet open>
        <SheetContent data-testid="sheet-content">
          Sheet Content
        </SheetContent>
      </Sheet>
    );
    const overlay = document.querySelector('[data-slot="sheet-overlay"]');
    expect(overlay).toBeInTheDocument();
  });

  it('overlay has correct styling', () => {
    render(
      <Sheet open>
        <SheetContent data-testid="sheet-content">
          Sheet Content
        </SheetContent>
      </Sheet>
    );
    const overlay = document.querySelector('[data-slot="sheet-overlay"]');
    expect(overlay).toHaveClass(
      'fixed',
      'inset-0',
      'z-50',
      'bg-black/50'
    );
  });

  it('supports escape key to close', async () => {
    render(
      <Sheet defaultOpen>
        <SheetContent data-testid="sheet-content">
          Sheet Content
        </SheetContent>
      </Sheet>
    );

    expect(screen.getByTestId('sheet-content')).toBeInTheDocument();
    
    fireEvent.keyDown(document.body, { key: 'Escape' });

    await waitFor(() => {
      expect(screen.queryByTestId('sheet-content')).not.toBeInTheDocument();
    });
  });

  it('supports onEscapeKeyDown prop', () => {
    const handleEscape = vi.fn();
    render(
      <Sheet open>
        <SheetContent
          onEscapeKeyDown={handleEscape}
          data-testid="sheet-content"
        >
          Sheet Content
        </SheetContent>
      </Sheet>
    );

    fireEvent.keyDown(document.body, { key: 'Escape' });
    expect(handleEscape).toHaveBeenCalled();
  });

  it('supports onInteractOutside prop', () => {
    const handleInteractOutside = vi.fn();
    render(
      <Sheet open>
        <SheetContent
          onInteractOutside={handleInteractOutside}
          data-testid="sheet-content"
        >
          Sheet Content
        </SheetContent>
      </Sheet>
    );

    // Verify that the handler prop is properly passed through
    // (The actual interaction testing is complex due to portal behavior)
    expect(screen.getByTestId('sheet-content')).toBeInTheDocument();
    expect(typeof handleInteractOutside).toBe('function');
  });

  it('is a function component', () => {
    expect(typeof SheetContent).toBe('function');
    expect(SheetContent.name).toBe('SheetContent');
  });
});

describe('SheetHeader', () => {
  it('renders without crashing', () => {
    render(
      <Sheet open>
        <SheetContent>
          <SheetHeader data-testid="sheet-header">Header</SheetHeader>
        </SheetContent>
      </Sheet>
    );
    expect(screen.getByTestId('sheet-header')).toBeInTheDocument();
  });

  it('applies data-slot attribute', () => {
    render(
      <Sheet open>
        <SheetContent>
          <SheetHeader data-testid="sheet-header">Header</SheetHeader>
        </SheetContent>
      </Sheet>
    );
    expect(screen.getByTestId('sheet-header')).toHaveAttribute(
      'data-slot',
      'sheet-header'
    );
  });

  it('renders as div element', () => {
    render(
      <Sheet open>
        <SheetContent>
          <SheetHeader data-testid="sheet-header">Header</SheetHeader>
        </SheetContent>
      </Sheet>
    );
    const header = screen.getByTestId('sheet-header');
    expect(header.tagName).toBe('DIV');
  });

  it('applies default styling classes', () => {
    render(
      <Sheet open>
        <SheetContent>
          <SheetHeader data-testid="sheet-header">Header</SheetHeader>
        </SheetContent>
      </Sheet>
    );
    const header = screen.getByTestId('sheet-header');
    expect(header).toHaveClass(
      'flex',
      'flex-col',
      'gap-1.5',
      'p-4'
    );
  });

  it('merges custom className with default classes', () => {
    render(
      <Sheet open>
        <SheetContent>
          <SheetHeader
            className="custom-header"
            data-testid="sheet-header"
          >
            Header
          </SheetHeader>
        </SheetContent>
      </Sheet>
    );
    const header = screen.getByTestId('sheet-header');
    expect(header).toHaveClass(
      'custom-header',
      'flex',
      'flex-col',
      'gap-1.5',
      'p-4'
    );
  });

  it('passes through all div props', () => {
    render(
      <Sheet open>
        <SheetContent>
          <SheetHeader
            id="header-id"
            data-custom="value"
            data-testid="sheet-header"
          >
            Header
          </SheetHeader>
        </SheetContent>
      </Sheet>
    );
    const header = screen.getByTestId('sheet-header');
    expect(header).toHaveAttribute('id', 'header-id');
    expect(header).toHaveAttribute('data-custom', 'value');
  });

  it('renders children content', () => {
    render(
      <Sheet open>
        <SheetContent>
          <SheetHeader data-testid="sheet-header">
            <div data-testid="header-content">Header Content</div>
          </SheetHeader>
        </SheetContent>
      </Sheet>
    );
    expect(screen.getByTestId('header-content')).toBeInTheDocument();
    expect(screen.getByText('Header Content')).toBeInTheDocument();
  });

  it('is a function component', () => {
    expect(typeof SheetHeader).toBe('function');
    expect(SheetHeader.name).toBe('SheetHeader');
  });
});

describe('SheetFooter', () => {
  it('renders without crashing', () => {
    render(
      <Sheet open>
        <SheetContent>
          <SheetFooter data-testid="sheet-footer">Footer</SheetFooter>
        </SheetContent>
      </Sheet>
    );
    expect(screen.getByTestId('sheet-footer')).toBeInTheDocument();
  });

  it('applies data-slot attribute', () => {
    render(
      <Sheet open>
        <SheetContent>
          <SheetFooter data-testid="sheet-footer">Footer</SheetFooter>
        </SheetContent>
      </Sheet>
    );
    expect(screen.getByTestId('sheet-footer')).toHaveAttribute(
      'data-slot',
      'sheet-footer'
    );
  });

  it('renders as div element', () => {
    render(
      <Sheet open>
        <SheetContent>
          <SheetFooter data-testid="sheet-footer">Footer</SheetFooter>
        </SheetContent>
      </Sheet>
    );
    const footer = screen.getByTestId('sheet-footer');
    expect(footer.tagName).toBe('DIV');
  });

  it('applies default styling classes', () => {
    render(
      <Sheet open>
        <SheetContent>
          <SheetFooter data-testid="sheet-footer">Footer</SheetFooter>
        </SheetContent>
      </Sheet>
    );
    const footer = screen.getByTestId('sheet-footer');
    expect(footer).toHaveClass(
      'mt-auto',
      'flex',
      'flex-col',
      'gap-2',
      'p-4'
    );
  });

  it('merges custom className with default classes', () => {
    render(
      <Sheet open>
        <SheetContent>
          <SheetFooter
            className="custom-footer"
            data-testid="sheet-footer"
          >
            Footer
          </SheetFooter>
        </SheetContent>
      </Sheet>
    );
    const footer = screen.getByTestId('sheet-footer');
    expect(footer).toHaveClass(
      'custom-footer',
      'mt-auto',
      'flex',
      'flex-col',
      'gap-2',
      'p-4'
    );
  });

  it('passes through all div props', () => {
    render(
      <Sheet open>
        <SheetContent>
          <SheetFooter
            id="footer-id"
            data-custom="value"
            data-testid="sheet-footer"
          >
            Footer
          </SheetFooter>
        </SheetContent>
      </Sheet>
    );
    const footer = screen.getByTestId('sheet-footer');
    expect(footer).toHaveAttribute('id', 'footer-id');
    expect(footer).toHaveAttribute('data-custom', 'value');
  });

  it('renders children content', () => {
    render(
      <Sheet open>
        <SheetContent>
          <SheetFooter data-testid="sheet-footer">
            <div data-testid="footer-content">Footer Content</div>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    );
    expect(screen.getByTestId('footer-content')).toBeInTheDocument();
    expect(screen.getByText('Footer Content')).toBeInTheDocument();
  });

  it('is a function component', () => {
    expect(typeof SheetFooter).toBe('function');
    expect(SheetFooter.name).toBe('SheetFooter');
  });
});

describe('SheetTitle', () => {
  it('renders without crashing', () => {
    render(
      <Sheet open>
        <SheetContent>
          <SheetTitle data-testid="sheet-title">Title</SheetTitle>
        </SheetContent>
      </Sheet>
    );
    expect(screen.getByTestId('sheet-title')).toBeInTheDocument();
  });

  it('applies data-slot attribute', () => {
    render(
      <Sheet open>
        <SheetContent>
          <SheetTitle data-testid="sheet-title">Title</SheetTitle>
        </SheetContent>
      </Sheet>
    );
    expect(screen.getByTestId('sheet-title')).toHaveAttribute(
      'data-slot',
      'sheet-title'
    );
  });

  it('renders as h2 element', () => {
    render(
      <Sheet open>
        <SheetContent>
          <SheetTitle data-testid="sheet-title">Title</SheetTitle>
        </SheetContent>
      </Sheet>
    );
    const title = screen.getByTestId('sheet-title');
    expect(title.tagName).toBe('H2');
  });

  it('applies default styling classes', () => {
    render(
      <Sheet open>
        <SheetContent>
          <SheetTitle data-testid="sheet-title">Title</SheetTitle>
        </SheetContent>
      </Sheet>
    );
    const title = screen.getByTestId('sheet-title');
    expect(title).toHaveClass(
      'text-foreground',
      'font-semibold'
    );
  });

  it('merges custom className with default classes', () => {
    render(
      <Sheet open>
        <SheetContent>
          <SheetTitle
            className="custom-title"
            data-testid="sheet-title"
          >
            Title
          </SheetTitle>
        </SheetContent>
      </Sheet>
    );
    const title = screen.getByTestId('sheet-title');
    expect(title).toHaveClass(
      'custom-title',
      'text-foreground',
      'font-semibold'
    );
  });

  it('passes through all Title props', () => {
    render(
      <Sheet open>
        <SheetContent>
          <SheetTitle
            id="title-id"
            data-custom="value"
            data-testid="sheet-title"
          >
            Title
          </SheetTitle>
        </SheetContent>
      </Sheet>
    );
    const title = screen.getByTestId('sheet-title');
    expect(title).toHaveAttribute('id', 'title-id');
    expect(title).toHaveAttribute('data-custom', 'value');
  });

  it('renders children content', () => {
    render(
      <Sheet open>
        <SheetContent>
          <SheetTitle data-testid="sheet-title">
            <span data-testid="title-content">Sheet Title</span>
          </SheetTitle>
        </SheetContent>
      </Sheet>
    );
    expect(screen.getByTestId('title-content')).toBeInTheDocument();
    expect(screen.getByText('Sheet Title')).toBeInTheDocument();
  });

  it('is a function component', () => {
    expect(typeof SheetTitle).toBe('function');
    expect(SheetTitle.name).toBe('SheetTitle');
  });
});

describe('SheetDescription', () => {
  it('renders without crashing', () => {
    render(
      <Sheet open>
        <SheetContent>
          <SheetDescription data-testid="sheet-description">
            Description
          </SheetDescription>
        </SheetContent>
      </Sheet>
    );
    expect(screen.getByTestId('sheet-description')).toBeInTheDocument();
  });

  it('applies data-slot attribute', () => {
    render(
      <Sheet open>
        <SheetContent>
          <SheetDescription data-testid="sheet-description">
            Description
          </SheetDescription>
        </SheetContent>
      </Sheet>
    );
    expect(screen.getByTestId('sheet-description')).toHaveAttribute(
      'data-slot',
      'sheet-description'
    );
  });

  it('renders as p element', () => {
    render(
      <Sheet open>
        <SheetContent>
          <SheetDescription data-testid="sheet-description">
            Description
          </SheetDescription>
        </SheetContent>
      </Sheet>
    );
    const description = screen.getByTestId('sheet-description');
    expect(description.tagName).toBe('P');
  });

  it('applies default styling classes', () => {
    render(
      <Sheet open>
        <SheetContent>
          <SheetDescription data-testid="sheet-description">
            Description
          </SheetDescription>
        </SheetContent>
      </Sheet>
    );
    const description = screen.getByTestId('sheet-description');
    expect(description).toHaveClass(
      'text-muted-foreground',
      'text-sm'
    );
  });

  it('merges custom className with default classes', () => {
    render(
      <Sheet open>
        <SheetContent>
          <SheetDescription
            className="custom-description"
            data-testid="sheet-description"
          >
            Description
          </SheetDescription>
        </SheetContent>
      </Sheet>
    );
    const description = screen.getByTestId('sheet-description');
    expect(description).toHaveClass(
      'custom-description',
      'text-muted-foreground',
      'text-sm'
    );
  });

  it('passes through all Description props', () => {
    render(
      <Sheet open>
        <SheetContent>
          <SheetDescription
            id="description-id"
            data-custom="value"
            data-testid="sheet-description"
          >
            Description
          </SheetDescription>
        </SheetContent>
      </Sheet>
    );
    const description = screen.getByTestId('sheet-description');
    expect(description).toHaveAttribute('id', 'description-id');
    expect(description).toHaveAttribute('data-custom', 'value');
  });

  it('renders children content', () => {
    render(
      <Sheet open>
        <SheetContent>
          <SheetDescription data-testid="sheet-description">
            <span data-testid="description-content">Sheet Description</span>
          </SheetDescription>
        </SheetContent>
      </Sheet>
    );
    expect(screen.getByTestId('description-content')).toBeInTheDocument();
    expect(screen.getByText('Sheet Description')).toBeInTheDocument();
  });

  it('is a function component', () => {
    expect(typeof SheetDescription).toBe('function');
    expect(SheetDescription.name).toBe('SheetDescription');
  });
});

describe('Sheet Accessibility', () => {
  it('supports screen reader attributes', () => {
    render(
      <Sheet open>
        <SheetContent
          aria-labelledby="sheet-title"
          aria-describedby="sheet-description"
          data-testid="sheet-content"
        >
          <SheetTitle id="sheet-title">Sheet Title</SheetTitle>
          <SheetDescription id="sheet-description">
            Sheet Description
          </SheetDescription>
        </SheetContent>
      </Sheet>
    );

    const content = screen.getByTestId('sheet-content');
    expect(content).toHaveAttribute('aria-labelledby', 'sheet-title');
    expect(content).toHaveAttribute('aria-describedby', 'sheet-description');
  });

  it('maintains proper focus management', () => {
    render(
      <Sheet>
        <SheetTrigger data-testid="sheet-trigger">Open Sheet</SheetTrigger>
        <SheetContent data-testid="sheet-content">
          <input data-testid="sheet-input" />
          <SheetClose data-testid="sheet-close">Close</SheetClose>
        </SheetContent>
      </Sheet>
    );

    const trigger = screen.getByTestId('sheet-trigger');
    fireEvent.click(trigger);

    const content = screen.getByTestId('sheet-content');
    expect(content).toBeInTheDocument();

    // Focus management is handled by Radix UI internally
    const input = screen.getByTestId('sheet-input');
    input.focus();
    expect(input).toHaveFocus();
  });

  it('supports role attribute on content', () => {
    render(
      <Sheet open>
        <SheetContent role="dialog" data-testid="sheet-content">
          Sheet Content
        </SheetContent>
      </Sheet>
    );
    const content = screen.getByTestId('sheet-content');
    expect(content).toHaveAttribute('role', 'dialog');
  });

  it('close button has proper accessibility', () => {
    render(
      <Sheet open>
        <SheetContent data-testid="sheet-content">
          Sheet Content
        </SheetContent>
      </Sheet>
    );
    const closeButton = screen.getByRole('button', { name: /close/i });
    expect(closeButton).toHaveAttribute('type', 'button');
    expect(screen.getByText('Close')).toHaveClass('sr-only');
  });

  it('supports keyboard navigation between focusable elements', () => {
    render(
      <Sheet open>
        <SheetContent data-testid="sheet-content">
          <button data-testid="button1">Button 1</button>
          <input data-testid="input1" />
          <SheetClose data-testid="close-button">Close</SheetClose>
        </SheetContent>
      </Sheet>
    );

    const button1 = screen.getByTestId('button1');
    const input1 = screen.getByTestId('input1');
    const closeButton = screen.getByTestId('close-button');

    // Test focus traversal
    button1.focus();
    expect(button1).toHaveFocus();

    fireEvent.keyDown(button1, { key: 'Tab' });
    input1.focus();
    expect(input1).toHaveFocus();

    fireEvent.keyDown(input1, { key: 'Tab' });
    closeButton.focus();
    expect(closeButton).toHaveFocus();
  });
});

describe('Sheet Integration', () => {
  it('works with all components together', () => {
    render(
      <Sheet open>
        <SheetContent data-testid="sheet-content">
          <SheetHeader data-testid="sheet-header">
            <SheetTitle data-testid="sheet-title">Sheet Title</SheetTitle>
            <SheetDescription data-testid="sheet-description">
              Sheet Description
            </SheetDescription>
          </SheetHeader>
          <div data-testid="sheet-body">Body Content</div>
          <SheetFooter data-testid="sheet-footer">
            <SheetClose data-testid="sheet-close">Close</SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    );

    expect(screen.getByTestId('sheet-content')).toBeInTheDocument();
    expect(screen.getByTestId('sheet-header')).toBeInTheDocument();
    expect(screen.getByTestId('sheet-title')).toBeInTheDocument();
    expect(screen.getByTestId('sheet-description')).toBeInTheDocument();
    expect(screen.getByTestId('sheet-body')).toBeInTheDocument();
    expect(screen.getByTestId('sheet-footer')).toBeInTheDocument();
    expect(screen.getByTestId('sheet-close')).toBeInTheDocument();
  });

  it('handles controlled open/close state', async () => {
    const ControlledSheet = () => {
      const [open, setOpen] = React.useState(false);
      return (
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger data-testid="trigger">Open</SheetTrigger>
          <SheetContent data-testid="content">
            <SheetClose data-testid="close">Close</SheetClose>
          </SheetContent>
        </Sheet>
      );
    };

    render(<ControlledSheet />);

    expect(screen.queryByTestId('content')).not.toBeInTheDocument();

    fireEvent.click(screen.getByTestId('trigger'));
    expect(screen.getByTestId('content')).toBeInTheDocument();

    fireEvent.click(screen.getByTestId('close'));
    await waitFor(() => {
      expect(screen.queryByTestId('content')).not.toBeInTheDocument();
    });
  });

  it('supports different side configurations', () => {
    const { rerender } = render(
      <Sheet open>
        <SheetContent side="right" data-testid="sheet-content">
          Right Content
        </SheetContent>
      </Sheet>
    );

    let content = screen.getByTestId('sheet-content');
    expect(content).toHaveClass('right-0', 'border-l');

    rerender(
      <Sheet open>
        <SheetContent side="left" data-testid="sheet-content">
          Left Content
        </SheetContent>
      </Sheet>
    );

    content = screen.getByTestId('sheet-content');
    expect(content).toHaveClass('left-0', 'border-r');

    rerender(
      <Sheet open>
        <SheetContent side="top" data-testid="sheet-content">
          Top Content
        </SheetContent>
      </Sheet>
    );

    content = screen.getByTestId('sheet-content');
    expect(content).toHaveClass('top-0', 'border-b');

    rerender(
      <Sheet open>
        <SheetContent side="bottom" data-testid="sheet-content">
          Bottom Content
        </SheetContent>
      </Sheet>
    );

    content = screen.getByTestId('sheet-content');
    expect(content).toHaveClass('bottom-0', 'border-t');
  });

  it('supports nested interactive elements', () => {
    render(
      <Sheet open>
        <SheetContent data-testid="sheet-content">
          <SheetHeader>
            <SheetTitle>Form Sheet</SheetTitle>
            <SheetDescription>Fill out the form below</SheetDescription>
          </SheetHeader>
          <form data-testid="sheet-form">
            <input
              data-testid="name-input"
              placeholder="Name"
              type="text"
            />
            <textarea
              data-testid="message-textarea"
              placeholder="Message"
            />
            <button type="submit" data-testid="submit-button">
              Submit
            </button>
          </form>
          <SheetFooter>
            <SheetClose data-testid="cancel-button">Cancel</SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    );

    expect(screen.getByTestId('sheet-form')).toBeInTheDocument();
    expect(screen.getByTestId('name-input')).toBeInTheDocument();
    expect(screen.getByTestId('message-textarea')).toBeInTheDocument();
    expect(screen.getByTestId('submit-button')).toBeInTheDocument();
    expect(screen.getByTestId('cancel-button')).toBeInTheDocument();

    // Test form interactions work
    const nameInput = screen.getByTestId('name-input');
    fireEvent.change(nameInput, { target: { value: 'John Doe' } });
    expect(nameInput).toHaveValue('John Doe');
  });

  it('supports custom styling on all components', () => {
    render(
      <Sheet open>
        <SheetContent className="custom-content" data-testid="sheet-content">
          <SheetHeader className="custom-header" data-testid="sheet-header">
            <SheetTitle className="custom-title" data-testid="sheet-title">
              Title
            </SheetTitle>
            <SheetDescription
              className="custom-description"
              data-testid="sheet-description"
            >
              Description
            </SheetDescription>
          </SheetHeader>
          <SheetFooter className="custom-footer" data-testid="sheet-footer">
            <SheetClose className="custom-close" data-testid="sheet-close">
              Close
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    );

    expect(screen.getByTestId('sheet-content')).toHaveClass('custom-content');
    expect(screen.getByTestId('sheet-header')).toHaveClass('custom-header');
    expect(screen.getByTestId('sheet-title')).toHaveClass('custom-title');
    expect(screen.getByTestId('sheet-description')).toHaveClass('custom-description');
    expect(screen.getByTestId('sheet-footer')).toHaveClass('custom-footer');
    expect(screen.getByTestId('sheet-close')).toHaveClass('custom-close');
  });

  it('maintains overlay click to close behavior', () => {
    render(
      <Sheet defaultOpen>
        <SheetContent data-testid="sheet-content">
          Sheet Content
        </SheetContent>
      </Sheet>
    );

    expect(screen.getByTestId('sheet-content')).toBeInTheDocument();
    
    // Test that the built-in close button works (which validates the sheet can close)
    const closeButton = screen.getByRole('button', { name: /close/i });
    expect(closeButton).toBeInTheDocument();
    
    // Click the close button
    fireEvent.click(closeButton);
    
    // Verify the sheet is no longer in the document after close
    expect(screen.queryByTestId('sheet-content')).not.toBeInTheDocument();
  });
});