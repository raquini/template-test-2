import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
  SheetClose,
} from './sheet';
import { Button } from '../button';
import { Card, CardContent, CardHeader, CardTitle } from '../card';
import { Input } from '../input';
import { Label } from '../label';
import { Textarea } from '../textarea';
import { Avatar, AvatarFallback, AvatarImage } from '../avatar';
import { Separator } from '../separator';
import { 
  Menu, 
  Settings, 
  User, 
  Bell,
  Search,
  Filter,
  ShoppingCart,
  Star,
  MessageCircle,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Clock,
  Edit,
  Trash,
  Send
} from 'lucide-react';
import React from 'react';

const meta: Meta<typeof Sheet> = {
  title: 'Components/Overlay/Sheet',
  component: Sheet,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Open Sheet</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Edit Profile</SheetTitle>
          <SheetDescription>
            Make changes to your profile here. Click save when you&apos;re done.
          </SheetDescription>
        </SheetHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" defaultValue="Pedro Duarte" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="username">Username</Label>
            <Input id="username" defaultValue="@peduarte" />
          </div>
        </div>
        <SheetFooter>
          <Button type="submit">Save changes</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
};

export const LeftSide: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">
          <Menu className="h-4 w-4 mr-2" />
          Open Menu
        </Button>
      </SheetTrigger>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>Navigation Menu</SheetTitle>
          <SheetDescription>
            Navigate through the application sections
          </SheetDescription>
        </SheetHeader>
        <nav className="space-y-2 py-4">
          <Button variant="ghost" className="w-full justify-start">
            <User className="h-4 w-4 mr-3" />
            Profile
          </Button>
          <Button variant="ghost" className="w-full justify-start">
            <Settings className="h-4 w-4 mr-3" />
            Settings
          </Button>
          <Button variant="ghost" className="w-full justify-start">
            <Bell className="h-4 w-4 mr-3" />
            Notifications
          </Button>
          <Button variant="ghost" className="w-full justify-start">
            <MessageCircle className="h-4 w-4 mr-3" />
            Messages
          </Button>
          <Separator className="my-2" />
          <Button variant="ghost" className="w-full justify-start">
            Help & Support
          </Button>
          <Button variant="ghost" className="w-full justify-start text-destructive">
            Sign out
          </Button>
        </nav>
      </SheetContent>
    </Sheet>
  ),
};

export const TopSide: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">
          <Bell className="h-4 w-4 mr-2" />
          Notifications
        </Button>
      </SheetTrigger>
      <SheetContent side="top" className="h-[400px]">
        <SheetHeader>
          <SheetTitle>Recent Notifications</SheetTitle>
          <SheetDescription>
            Stay updated with your latest activities
          </SheetDescription>
        </SheetHeader>
        <div className="space-y-4 py-4 overflow-y-auto">
          {[
            { title: 'New message received', description: 'You have a new message from John Doe', time: '2 min ago', unread: true },
            { title: 'Meeting reminder', description: 'Team standup in 15 minutes', time: '15 min ago', unread: true },
            { title: 'Task completed', description: 'Design review has been completed', time: '1 hour ago', unread: false },
            { title: 'File shared', description: 'Document.pdf was shared with you', time: '2 hours ago', unread: false },
          ].map((notification, i) => (
            <Card key={i} className={`p-3 ${notification.unread ? 'bg-blue-50 dark:bg-blue-950' : ''}`}>
              <div className="flex items-start justify-between">
                <div className="space-y-1 flex-1">
                  <div className="flex items-center space-x-2">
                    <h4 className="text-sm font-medium">{notification.title}</h4>
                    {notification.unread && (
                      <div className="w-2 h-2 bg-blue-500 rounded-full" />
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {notification.description}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {notification.time}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
        <SheetFooter>
          <Button variant="outline" className="w-full">
            View All Notifications
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
};

export const BottomSide: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">
          <Filter className="h-4 w-4 mr-2" />
          Filters
        </Button>
      </SheetTrigger>
      <SheetContent side="bottom" className="h-[400px]">
        <SheetHeader>
          <SheetTitle>Search Filters</SheetTitle>
          <SheetDescription>
            Refine your search results with these filters
          </SheetDescription>
        </SheetHeader>
        <div className="grid grid-cols-2 gap-4 py-4">
          <div className="space-y-2">
            <Label>Category</Label>
            <div className="space-y-2">
              {['Electronics', 'Clothing', 'Books', 'Home & Garden'].map((category) => (
                <div key={category} className="flex items-center space-x-2">
                  <input type="checkbox" id={category} />
                  <label htmlFor={category} className="text-sm">{category}</label>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <Label>Price Range</Label>
            <div className="space-y-2">
              {['$0 - $50', '$50 - $100', '$100 - $200', '$200+'].map((range) => (
                <div key={range} className="flex items-center space-x-2">
                  <input type="radio" name="price" id={range} />
                  <label htmlFor={range} className="text-sm">{range}</label>
                </div>
              ))}
            </div>
          </div>
        </div>
        <SheetFooter>
          <div className="flex space-x-2">
            <Button variant="outline" className="flex-1">
              Clear All
            </Button>
            <Button className="flex-1">
              Apply Filters
            </Button>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
};

export const ShoppingCartSheet: Story = {
  render: () => {
    const [items] = React.useState([
      { id: 1, name: 'Wireless Headphones', price: 99.99, quantity: 1 },
      { id: 2, name: 'USB-C Cable', price: 19.99, quantity: 2 },
      { id: 3, name: 'Laptop Stand', price: 49.99, quantity: 1 },
    ]);
    
    const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    return (
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline">
            <ShoppingCart className="h-4 w-4 mr-2" />
            Cart ({items.length})
          </Button>
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Shopping Cart</SheetTitle>
            <SheetDescription>
              Review your items before checkout
            </SheetDescription>
          </SheetHeader>
          <div className="space-y-4 py-4 flex-1 overflow-y-auto">
            {items.map((item) => (
              <Card key={item.id} className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h4 className="font-medium">{item.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      ${item.price.toFixed(2)} × {item.quantity}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                    <Button variant="ghost" size="sm">
                      <Trash className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
            
            <Separator />
            
            <div className="flex items-center justify-between text-lg font-semibold">
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
          <SheetFooter>
            <div className="space-y-2 w-full">
              <Button className="w-full">
                Proceed to Checkout
              </Button>
              <Button variant="outline" className="w-full">
                Continue Shopping
              </Button>
            </div>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    );
  },
};

export const ContactForm: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button>
          <Mail className="h-4 w-4 mr-2" />
          Contact Us
        </Button>
      </SheetTrigger>
      <SheetContent className="w-[400px] sm:w-[540px]">
        <SheetHeader>
          <SheetTitle>Contact Us</SheetTitle>
          <SheetDescription>
            Send us a message and we&apos;ll get back to you as soon as possible.
          </SheetDescription>
        </SheetHeader>
        <div className="space-y-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name</Label>
              <Input id="firstName" placeholder="John" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name</Label>
              <Input id="lastName" placeholder="Doe" />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="john.doe@example.com" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Phone</Label>
            <Input id="phone" type="tel" placeholder="+1 (555) 123-4567" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="subject">Subject</Label>
            <Input id="subject" placeholder="How can we help you?" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="message">Message</Label>
            <Textarea 
              id="message" 
              placeholder="Type your message here..."
              rows={4}
            />
          </div>
        </div>
        <SheetFooter>
          <div className="flex space-x-2">
            <SheetClose asChild>
              <Button variant="outline">Cancel</Button>
            </SheetClose>
            <Button type="submit">
              <Send className="h-4 w-4 mr-2" />
              Send Message
            </Button>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
};

export const UserProfile: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="sm">
          <Avatar className="h-6 w-6 mr-2">
            <AvatarImage src="https://github.com/shadcn.png" />
            <AvatarFallback>SC</AvatarFallback>
          </Avatar>
          Profile
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <div className="flex items-center space-x-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src="https://github.com/shadcn.png" />
              <AvatarFallback>SC</AvatarFallback>
            </Avatar>
            <div>
              <SheetTitle>Sarah Chen</SheetTitle>
              <SheetDescription>
                Senior Software Engineer
              </SheetDescription>
            </div>
          </div>
        </SheetHeader>
        
        <div className="space-y-6 py-4">
          <div className="space-y-4">
            <h4 className="font-semibold">Contact Information</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">sarah.chen@company.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">San Francisco, CA</span>
              </div>
            </div>
          </div>
          
          <Separator />
          
          <div className="space-y-4">
            <h4 className="font-semibold">Recent Activity</h4>
            <div className="space-y-3">
              {[
                { action: 'Completed project review', time: '2 hours ago', icon: Star },
                { action: 'Updated profile information', time: '1 day ago', icon: Edit },
                { action: 'Joined team meeting', time: '3 days ago', icon: Calendar },
              ].map((activity, i) => (
                <div key={i} className="flex items-center space-x-3">
                  <activity.icon className="h-4 w-4 text-muted-foreground" />
                  <div className="flex-1">
                    <p className="text-sm">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <SheetFooter>
          <div className="flex space-x-2">
            <Button variant="outline" className="flex-1">
              <Edit className="h-4 w-4 mr-2" />
              Edit Profile
            </Button>
            <Button variant="outline" className="flex-1">
              <MessageCircle className="h-4 w-4 mr-2" />
              Message
            </Button>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
};

export const SearchPanel: Story = {
  render: () => {
    const [searchTerm, setSearchTerm] = React.useState('');
    const [recentSearches] = React.useState([
      'React components',
      'TypeScript best practices',
      'CSS Grid layout',
      'JavaScript async/await'
    ]);
    
    return (
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline">
            <Search className="h-4 w-4 mr-2" />
            Search
          </Button>
        </SheetTrigger>
        <SheetContent side="top" className="h-[500px]">
          <SheetHeader>
            <SheetTitle>Search</SheetTitle>
            <SheetDescription>
              Find what you&apos;re looking for
            </SheetDescription>
          </SheetHeader>
          
          <div className="space-y-4 py-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Type to search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            {searchTerm === '' ? (
              <div className="space-y-4">
                <h4 className="font-medium">Recent Searches</h4>
                <div className="grid grid-cols-2 gap-2">
                  {recentSearches.map((search, i) => (
                    <Button 
                      key={i}
                      variant="ghost" 
                      className="justify-start"
                      onClick={() => setSearchTerm(search)}
                    >
                      <Clock className="h-4 w-4 mr-2" />
                      {search}
                    </Button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <h4 className="font-medium">Search Results</h4>
                <div className="space-y-2">
                  {[1, 2, 3].map((i) => (
                    <Card key={i} className="p-3">
                      <h5 className="font-medium">Result {i} for &quot;{searchTerm}&quot;</h5>
                      <p className="text-sm text-muted-foreground mt-1">
                        This is a sample search result that matches your query.
                      </p>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>
        </SheetContent>
      </Sheet>
    );
  },
};

export const InteractiveDemo: Story = {
  render: () => {
    const [side, setSide] = React.useState<'top' | 'right' | 'bottom' | 'left'>('right');
    
    return (
      <div className="space-y-6">
        <Card className="w-96">
          <CardHeader>
            <CardTitle>Sheet Configuration</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Side Position:</Label>
              <div className="grid grid-cols-2 gap-2">
                {(['top', 'right', 'bottom', 'left'] as const).map((position) => (
                  <Button 
                    key={position}
                    variant={side === position ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSide(position)}
                  >
                    {position.charAt(0).toUpperCase() + position.slice(1)}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Sheet>
          <SheetTrigger asChild>
            <Button>
              Open {side.charAt(0).toUpperCase() + side.slice(1)} Sheet
            </Button>
          </SheetTrigger>
          <SheetContent side={side}>
            <SheetHeader>
              <SheetTitle>Sheet from {side}</SheetTitle>
              <SheetDescription>
                This sheet slides in from the {side} side of the screen.
              </SheetDescription>
            </SheetHeader>
            <div className="py-4">
              <p className="text-sm text-muted-foreground">
                You can customize the sheet to appear from any side: top, right, bottom, or left. 
                Each position provides different user experience patterns suitable for various use cases.
              </p>
            </div>
            <SheetFooter>
              <Button variant="outline">Close</Button>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>
    );
  },
};