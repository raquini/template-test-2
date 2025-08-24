import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from './badge';
import { Check, X, AlertTriangle, Star, Heart, ShoppingCart } from 'lucide-react';

const meta: Meta<typeof Badge> = {
  title: 'Components/Core/Badge',
  component: Badge,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['default', 'secondary', 'destructive', 'outline'],
    },
    asChild: {
      control: { type: 'boolean' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Badge',
  },
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    children: 'Secondary',
  },
};

export const Destructive: Story = {
  args: {
    variant: 'destructive',
    children: 'Destructive',
  },
};

export const Outline: Story = {
  args: {
    variant: 'outline',
    children: 'Outline',
  },
};

export const WithIcon: Story = {
  args: {},
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge>
        <Check className="mr-1" />
        Success
      </Badge>
      <Badge variant="destructive">
        <X className="mr-1" />
        Error
      </Badge>
      <Badge variant="secondary">
        <AlertTriangle className="mr-1" />
        Warning
      </Badge>
      <Badge variant="outline">
        <Star className="mr-1" />
        Featured
      </Badge>
    </div>
  ),
};

export const AllVariants: Story = {
  args: {},
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="outline">Outline</Badge>
    </div>
  ),
};

export const WithNumbers: Story = {
  args: {},
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge>1</Badge>
      <Badge variant="secondary">23</Badge>
      <Badge variant="destructive">456</Badge>
      <Badge variant="outline">7.8K</Badge>
    </div>
  ),
};

export const StatusBadges: Story = {
  args: {},
  render: () => (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <span className="text-sm">Order Status:</span>
        <Badge>
          <Check />
          Delivered
        </Badge>
      </div>
      
      <div className="flex items-center gap-2">
        <span className="text-sm">Account Status:</span>
        <Badge variant="secondary">Pending</Badge>
      </div>
      
      <div className="flex items-center gap-2">
        <span className="text-sm">System Status:</span>
        <Badge variant="destructive">
          <X />
          Offline
        </Badge>
      </div>
      
      <div className="flex items-center gap-2">
        <span className="text-sm">Plan:</span>
        <Badge variant="outline">
          <Star />
          Premium
        </Badge>
      </div>
    </div>
  ),
};

export const Interactive: Story = {
  args: {},
  render: () => (
    <div className="space-y-4">
      <div>
        <h4 className="text-sm font-medium mb-2">Clickable Badges (asChild)</h4>
        <div className="flex gap-2">
          <Badge asChild>
            <button className="cursor-pointer">
              <Heart />
              Like
            </button>
          </Badge>
          <Badge variant="secondary" asChild>
            <a href="#" className="cursor-pointer">
              <ShoppingCart />
              Add to Cart
            </a>
          </Badge>
        </div>
      </div>
    </div>
  ),
};

export const NotificationBadges: Story = {
  args: {},
  render: () => (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <div className="relative">
          <button className="px-4 py-2 bg-muted rounded-md">
            Messages
          </button>
          <Badge className="absolute -top-2 -right-2 h-5 w-5 p-0 text-xs">
            3
          </Badge>
        </div>
        
        <div className="relative">
          <button className="px-4 py-2 bg-muted rounded-md">
            Notifications
          </button>
          <Badge 
            variant="destructive" 
            className="absolute -top-2 -right-2 h-5 w-5 p-0 text-xs"
          >
            9
          </Badge>
        </div>
        
        <div className="relative">
          <button className="px-4 py-2 bg-muted rounded-md">
            Cart
          </button>
          <Badge 
            variant="secondary" 
            className="absolute -top-2 -right-2 h-5 w-5 p-0 text-xs"
          >
            12
          </Badge>
        </div>
      </div>
    </div>
  ),
};

export const TagSystem: Story = {
  args: {},
  render: () => (
    <div className="space-y-4">
      <div>
        <h4 className="text-sm font-medium mb-2">Article Tags</h4>
        <div className="flex flex-wrap gap-2">
          <Badge variant="outline">React</Badge>
          <Badge variant="outline">TypeScript</Badge>
          <Badge variant="outline">JavaScript</Badge>
          <Badge variant="outline">CSS</Badge>
          <Badge variant="outline">HTML</Badge>
        </div>
      </div>
      
      <div>
        <h4 className="text-sm font-medium mb-2">Skill Levels</h4>
        <div className="flex gap-2">
          <Badge>Expert</Badge>
          <Badge variant="secondary">Intermediate</Badge>
          <Badge variant="outline">Beginner</Badge>
        </div>
      </div>
      
      <div>
        <h4 className="text-sm font-medium mb-2">Priority Tags</h4>
        <div className="flex gap-2">
          <Badge variant="destructive">Critical</Badge>
          <Badge variant="secondary">Medium</Badge>
          <Badge variant="outline">Low</Badge>
        </div>
      </div>
    </div>
  ),
};

export const CustomSizes: Story = {
  args: {},
  render: () => (
    <div className="space-y-4">
      <div>
        <h4 className="text-sm font-medium mb-2">Small Badges</h4>
        <div className="flex gap-2">
          <Badge className="text-[10px] px-1 py-0">XS</Badge>
          <Badge variant="secondary" className="text-[10px] px-1 py-0">XS</Badge>
          <Badge variant="destructive" className="text-[10px] px-1 py-0">XS</Badge>
          <Badge variant="outline" className="text-[10px] px-1 py-0">XS</Badge>
        </div>
      </div>
      
      <div>
        <h4 className="text-sm font-medium mb-2">Default Size</h4>
        <div className="flex gap-2">
          <Badge>Default</Badge>
          <Badge variant="secondary">Default</Badge>
          <Badge variant="destructive">Default</Badge>
          <Badge variant="outline">Default</Badge>
        </div>
      </div>
      
      <div>
        <h4 className="text-sm font-medium mb-2">Large Badges</h4>
        <div className="flex gap-2">
          <Badge className="text-sm px-3 py-1">Large</Badge>
          <Badge variant="secondary" className="text-sm px-3 py-1">Large</Badge>
          <Badge variant="destructive" className="text-sm px-3 py-1">Large</Badge>
          <Badge variant="outline" className="text-sm px-3 py-1">Large</Badge>
        </div>
      </div>
    </div>
  ),
};