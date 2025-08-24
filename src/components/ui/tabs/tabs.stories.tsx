import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './tabs';
import { Button } from '../button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../card';
import { Input } from '../input';
import { Label } from '../label';
import { Textarea } from '../textarea';
import { Badge } from '../badge';
import { Avatar, AvatarFallback, AvatarImage } from '../avatar';
import { Separator } from '../separator';
import { 
  User, 
  Settings, 
  Bell, 
  CreditCard, 
  Shield, 
  Camera, 
  Mail, 
  Phone, 
  MapPin,
  Calendar,
  Clock,
  Heart,
  MessageSquare,
  Share2,
  Download,
  Eye,
  BarChart3,
  Users,
  FileText,
  Database
} from 'lucide-react';
import React from 'react';

const meta: Meta<typeof Tabs> = {
  title: 'Components/Navigation/Tabs',
  component: Tabs,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Tabs defaultValue="account" className="w-[400px]">
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
      </TabsList>
      <TabsContent value="account" className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" defaultValue="Pedro Duarte" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="username">Username</Label>
          <Input id="username" defaultValue="@peduarte" />
        </div>
      </TabsContent>
      <TabsContent value="password" className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="current">Current password</Label>
          <Input id="current" type="password" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="new">New password</Label>
          <Input id="new" type="password" />
        </div>
      </TabsContent>
    </Tabs>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <Tabs defaultValue="profile" className="w-[500px]">
      <TabsList className="grid w-full grid-cols-4">
        <TabsTrigger value="profile">
          <User className="h-4 w-4 mr-2" />
          Profile
        </TabsTrigger>
        <TabsTrigger value="settings">
          <Settings className="h-4 w-4 mr-2" />
          Settings
        </TabsTrigger>
        <TabsTrigger value="notifications">
          <Bell className="h-4 w-4 mr-2" />
          Notifications
        </TabsTrigger>
        <TabsTrigger value="billing">
          <CreditCard className="h-4 w-4 mr-2" />
          Billing
        </TabsTrigger>
      </TabsList>
      <TabsContent value="profile" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Profile Information</CardTitle>
            <CardDescription>Update your profile details here.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-4">
              <Avatar>
                <AvatarImage src="https://github.com/shadcn.png" />
                <AvatarFallback>PD</AvatarFallback>
              </Avatar>
              <Button variant="outline">
                <Camera className="h-4 w-4 mr-2" />
                Change Photo
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input id="firstName" defaultValue="Pedro" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input id="lastName" defaultValue="Duarte" />
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button>Save Changes</Button>
          </CardFooter>
        </Card>
      </TabsContent>
      <TabsContent value="settings" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Account Settings</CardTitle>
            <CardDescription>Manage your account preferences.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" defaultValue="pedro@example.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="language">Language</Label>
              <select id="language" className="w-full p-2 border border-input bg-background rounded-md">
                <option>English</option>
                <option>Spanish</option>
                <option>French</option>
              </select>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="notifications" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Notification Preferences</CardTitle>
            <CardDescription>Choose what notifications you want to receive.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Email notifications</div>
                <div className="text-sm text-muted-foreground">Receive notifications via email</div>
              </div>
              <input type="checkbox" defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Push notifications</div>
                <div className="text-sm text-muted-foreground">Receive push notifications</div>
              </div>
              <input type="checkbox" />
            </div>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="billing" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Billing Information</CardTitle>
            <CardDescription>Manage your billing and subscription.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Current Plan</div>
                <div className="text-sm text-muted-foreground">Pro Plan - $29/month</div>
              </div>
              <Badge>Active</Badge>
            </div>
            <Button variant="outline" className="w-full">
              Change Plan
            </Button>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  ),
};

export const VerticalTabs: Story = {
  render: () => (
    <Tabs defaultValue="overview" className="flex w-[600px] h-[400px]" orientation="vertical">
      <TabsList className="flex-col h-full w-[200px]">
        <TabsTrigger value="overview" className="w-full">
          <BarChart3 className="h-4 w-4 mr-2" />
          Overview
        </TabsTrigger>
        <TabsTrigger value="analytics" className="w-full">
          <Users className="h-4 w-4 mr-2" />
          Analytics
        </TabsTrigger>
        <TabsTrigger value="reports" className="w-full">
          <FileText className="h-4 w-4 mr-2" />
          Reports
        </TabsTrigger>
        <TabsTrigger value="data" className="w-full">
          <Database className="h-4 w-4 mr-2" />
          Data
        </TabsTrigger>
      </TabsList>
      <div className="flex-1 ml-4">
        <TabsContent value="overview" className="h-full">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Overview</CardTitle>
              <CardDescription>General overview of your dashboard</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="border rounded-lg p-4">
                    <div className="text-2xl font-bold">$45,231.89</div>
                    <p className="text-sm text-muted-foreground">Total Revenue</p>
                  </div>
                  <div className="border rounded-lg p-4">
                    <div className="text-2xl font-bold">+2350</div>
                    <p className="text-sm text-muted-foreground">Sales</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="analytics" className="h-full">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Analytics</CardTitle>
              <CardDescription>Detailed analytics and insights</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="text-sm">User engagement metrics and performance data would be displayed here.</div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="reports" className="h-full">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Reports</CardTitle>
              <CardDescription>Generate and view reports</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Button>Generate New Report</Button>
                <div className="text-sm text-muted-foreground">No reports available yet.</div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="data" className="h-full">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Data Management</CardTitle>
              <CardDescription>Import and export your data</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex space-x-2">
                  <Button variant="outline">Import Data</Button>
                  <Button variant="outline">Export Data</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </div>
    </Tabs>
  ),
};

export const ContactTabs: Story = {
  render: () => (
    <Tabs defaultValue="contact" className="w-[500px]">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="contact">
          <Mail className="h-4 w-4 mr-2" />
          Contact
        </TabsTrigger>
        <TabsTrigger value="address">
          <MapPin className="h-4 w-4 mr-2" />
          Address
        </TabsTrigger>
        <TabsTrigger value="schedule">
          <Calendar className="h-4 w-4 mr-2" />
          Schedule
        </TabsTrigger>
      </TabsList>
      <TabsContent value="contact" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Contact Information</CardTitle>
            <CardDescription>How can we reach you?</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input id="email" type="email" placeholder="john@example.com" className="pl-10" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input id="phone" type="tel" placeholder="+1 (555) 123-4567" className="pl-10" />
              </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="address" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Address Details</CardTitle>
            <CardDescription>Where are you located?</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="street">Street Address</Label>
              <Input id="street" placeholder="123 Main Street" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="city">City</Label>
                <Input id="city" placeholder="New York" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="zip">ZIP Code</Label>
                <Input id="zip" placeholder="10001" />
              </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="schedule" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Schedule Preferences</CardTitle>
            <CardDescription>When are you available?</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="date">Preferred Date</Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input id="date" type="date" className="pl-10" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="time">Preferred Time</Label>
              <div className="relative">
                <Clock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input id="time" type="time" className="pl-10" />
              </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  ),
};

export const SocialMediaTabs: Story = {
  render: () => (
    <Tabs defaultValue="posts" className="w-[600px]">
      <TabsList className="grid w-full grid-cols-4">
        <TabsTrigger value="posts">
          <FileText className="h-4 w-4 mr-2" />
          Posts
        </TabsTrigger>
        <TabsTrigger value="activity">
          <Heart className="h-4 w-4 mr-2" />
          Activity
        </TabsTrigger>
        <TabsTrigger value="messages">
          <MessageSquare className="h-4 w-4 mr-2" />
          Messages
        </TabsTrigger>
        <TabsTrigger value="analytics">
          <BarChart3 className="h-4 w-4 mr-2" />
          Analytics
        </TabsTrigger>
      </TabsList>
      <TabsContent value="posts" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Create New Post</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea placeholder="What's on your mind?" rows={3} />
            <div className="flex items-center justify-between">
              <div className="flex space-x-2">
                <Button variant="outline" size="sm">
                  <Camera className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm">
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
              <Button>Post</Button>
            </div>
          </CardContent>
        </Card>
        <div className="space-y-4">
          {[1, 2, 3].map((post) => (
            <Card key={post}>
              <CardHeader className="pb-3">
                <div className="flex items-center space-x-3">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback>U{post}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold text-sm">User {post}</div>
                    <div className="text-xs text-muted-foreground">2 hours ago</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-sm">This is a sample post content for post {post}.</p>
              </CardContent>
              <CardFooter className="pt-0">
                <div className="flex space-x-4">
                  <Button variant="ghost" size="sm">
                    <Heart className="h-4 w-4 mr-1" />
                    Like
                  </Button>
                  <Button variant="ghost" size="sm">
                    <MessageSquare className="h-4 w-4 mr-1" />
                    Comment
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Share2 className="h-4 w-4 mr-1" />
                    Share
                  </Button>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      </TabsContent>
      <TabsContent value="activity" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { action: "liked your post", user: "Alice", time: "5 min ago" },
                { action: "commented on your photo", user: "Bob", time: "1 hour ago" },
                { action: "shared your article", user: "Carol", time: "2 hours ago" },
              ].map((activity, i) => (
                <div key={i} className="flex items-center space-x-3">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback>{activity.user[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="text-sm">
                      <span className="font-medium">{activity.user}</span> {activity.action}
                    </p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="messages" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Messages</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[1, 2, 3].map((msg) => (
                <div key={msg} className="flex items-center space-x-3 p-3 border rounded-lg">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback>U{msg}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-sm">User {msg}</span>
                      <span className="text-xs text-muted-foreground">2h</span>
                    </div>
                    <p className="text-sm text-muted-foreground">Hey, how are you doing?</p>
                  </div>
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="analytics" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Post Analytics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="border rounded-lg p-4 text-center">
                <div className="text-2xl font-bold">1,234</div>
                <p className="text-sm text-muted-foreground">Total Views</p>
              </div>
              <div className="border rounded-lg p-4 text-center">
                <div className="text-2xl font-bold">89</div>
                <p className="text-sm text-muted-foreground">Likes</p>
              </div>
              <div className="border rounded-lg p-4 text-center">
                <div className="text-2xl font-bold">23</div>
                <p className="text-sm text-muted-foreground">Comments</p>
              </div>
              <div className="border rounded-lg p-4 text-center">
                <div className="text-2xl font-bold">12</div>
                <p className="text-sm text-muted-foreground">Shares</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  ),
};

export const SecurityTabs: Story = {
  render: () => (
    <Tabs defaultValue="password" className="w-[500px]">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="password">
          <Shield className="h-4 w-4 mr-2" />
          Password
        </TabsTrigger>
        <TabsTrigger value="sessions">
          <Eye className="h-4 w-4 mr-2" />
          Sessions
        </TabsTrigger>
        <TabsTrigger value="downloads">
          <Download className="h-4 w-4 mr-2" />
          Data
        </TabsTrigger>
      </TabsList>
      <TabsContent value="password" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Change Password</CardTitle>
            <CardDescription>Update your account password</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="current-password">Current Password</Label>
              <Input id="current-password" type="password" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-password">New Password</Label>
              <Input id="new-password" type="password" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirm-password">Confirm New Password</Label>
              <Input id="confirm-password" type="password" />
            </div>
          </CardContent>
          <CardFooter>
            <Button>Update Password</Button>
          </CardFooter>
        </Card>
      </TabsContent>
      <TabsContent value="sessions" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Active Sessions</CardTitle>
            <CardDescription>Manage your active sessions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { device: "MacBook Pro", location: "San Francisco, CA", current: true },
                { device: "iPhone 13", location: "San Francisco, CA", current: false },
                { device: "Chrome Browser", location: "New York, NY", current: false },
              ].map((session, i) => (
                <div key={i} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <div className="font-medium text-sm">{session.device}</div>
                    <div className="text-xs text-muted-foreground">{session.location}</div>
                    {session.current && (
                      <Badge variant="secondary" className="mt-1 text-xs">Current</Badge>
                    )}
                  </div>
                  {!session.current && (
                    <Button variant="outline" size="sm">Revoke</Button>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="downloads" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Download Your Data</CardTitle>
            <CardDescription>Export your account data</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <h4 className="font-medium">Available Downloads</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Profile Information</span>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Posts and Comments</span>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Account Activity</span>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full">
              <Download className="h-4 w-4 mr-2" />
              Download All Data
            </Button>
          </CardFooter>
        </Card>
      </TabsContent>
    </Tabs>
  ),
};

export const InteractiveDemo: Story = {
  render: () => {
    const [activeTab, setActiveTab] = React.useState('tab1');
    const [tabCount, setTabCount] = React.useState(3);
    
    const addTab = () => {
      setTabCount(prev => prev + 1);
    };
    
    const removeTab = () => {
      if (tabCount > 1) {
        setTabCount(prev => prev - 1);
        if (activeTab === `tab${tabCount}`) {
          setActiveTab('tab1');
        }
      }
    };
    
    return (
      <div className="w-[600px] space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Interactive Tabs Demo</CardTitle>
            <CardDescription>Dynamically add and remove tabs</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-2 mb-4">
              <Button onClick={addTab} size="sm">Add Tab</Button>
              <Button onClick={removeTab} variant="outline" size="sm" disabled={tabCount <= 1}>
                Remove Tab
              </Button>
              <Separator orientation="vertical" className="h-6" />
              <span className="text-sm text-muted-foreground">
                Total tabs: {tabCount}
              </span>
            </div>
            
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList>
                {Array.from({ length: tabCount }, (_, i) => (
                  <TabsTrigger key={i + 1} value={`tab${i + 1}`}>
                    Tab {i + 1}
                  </TabsTrigger>
                ))}
              </TabsList>
              {Array.from({ length: tabCount }, (_, i) => (
                <TabsContent key={i + 1} value={`tab${i + 1}`} className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Tab {i + 1} Content</CardTitle>
                      <CardDescription>This is the content for tab {i + 1}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        Dynamic content for tab {i + 1}. You can add or remove tabs using the buttons above.
                        The active tab is: <Badge variant="secondary">{activeTab}</Badge>
                      </p>
                      <div className="mt-4">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => {
                            const nextTab = i + 1 < tabCount ? `tab${i + 2}` : 'tab1';
                            setActiveTab(nextTab);
                          }}
                        >
                          Switch to Next Tab
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              ))}
            </Tabs>
          </CardContent>
        </Card>
      </div>
    );
  },
};