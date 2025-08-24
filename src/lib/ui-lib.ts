// Re-export all UI components from the local ui directory
// These components should eventually be replaced with a published npm package

// Core components
export { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs/tabs';
export { Badge } from '../components/ui/badge/badge';
export { Skeleton } from '../components/ui/skeleton/skeleton';
export { Sheet, SheetContent, SheetTrigger } from '../components/ui/sheet/sheet';

// Additional exports that might be needed
export { Button } from '../components/ui/button';
export { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
export { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger, DialogClose } from '../components/ui/dialog';
export { ScrollArea } from '../components/ui/scroll-area';

// Import all other components from the index file
export { 
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Textarea,
  Switch,
  Checkbox,
  RadioGroup,
  RadioGroupItem,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  Progress,
  Alert,
  AlertDescription,
  AlertTitle,
  Avatar,
  AvatarFallback,
  AvatarImage,
  Separator,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  TooltipProvider
} from '../components/ui/index';
export { cn } from '../lib/utils';