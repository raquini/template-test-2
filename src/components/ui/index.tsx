// Placeholder components - these should be replaced with proper implementations
import * as React from "react"
import { cn } from "../../lib/utils"

// Input
export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      "flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500",
      className
    )}
    {...props}
  />
))

// Label
export const Label = React.forwardRef<
  HTMLLabelElement,
  React.LabelHTMLAttributes<HTMLLabelElement>
>(({ className, ...props }, ref) => (
  <label
    ref={ref}
    className={cn("text-sm font-medium leading-none", className)}
    {...props}
  />
))

// Select components
export const Select = ({ children, ...props }: any) => <div {...props}>{children}</div>
export const SelectTrigger = ({ children, ...props }: any) => (
  <button className="flex h-10 w-full items-center justify-between rounded-md border border-gray-300 bg-white px-3 py-2 text-sm" {...props}>
    {children}
  </button>
)
export const SelectContent = ({ children, ...props }: any) => (
  <div className="absolute z-50 min-w-[8rem] overflow-hidden rounded-md border bg-white shadow-md" {...props}>
    {children}
  </div>
)
export const SelectItem = ({ children, ...props }: any) => (
  <div className="relative flex cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm hover:bg-gray-100" {...props}>
    {children}
  </div>
)
export const SelectValue = ({ placeholder, ...props }: any) => <span {...props}>{placeholder}</span>

// Textarea
export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "flex min-h-[80px] w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500",
      className
    )}
    {...props}
  />
))

// Switch
export const Switch = ({ checked, onCheckedChange, ...props }: any) => (
  <button
    role="switch"
    aria-checked={checked}
    className={cn(
      "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
      checked ? "bg-blue-600" : "bg-gray-200"
    )}
    onClick={() => onCheckedChange?.(!checked)}
    {...props}
  >
    <span
      className={cn(
        "inline-block h-4 w-4 transform rounded-full bg-white transition-transform",
        checked ? "translate-x-6" : "translate-x-1"
      )}
    />
  </button>
)

// Checkbox
export const Checkbox = ({ checked, onCheckedChange, ...props }: any) => (
  <input
    type="checkbox"
    checked={checked}
    onChange={(e) => onCheckedChange?.(e.target.checked)}
    className="h-4 w-4 rounded border-gray-300"
    {...props}
  />
)

// RadioGroup
export const RadioGroup = ({ children, ...props }: any) => <div {...props}>{children}</div>
export const RadioGroupItem = ({ value, ...props }: any) => (
  <input type="radio" value={value} className="h-4 w-4" {...props} />
)

// DropdownMenu
export const DropdownMenu = ({ children, ...props }: any) => <div {...props}>{children}</div>
export const DropdownMenuTrigger = ({ children, ...props }: any) => children
export const DropdownMenuContent = ({ children, ...props }: any) => (
  <div className="absolute z-50 min-w-[8rem] overflow-hidden rounded-md border bg-white p-1 shadow-md" {...props}>
    {children}
  </div>
)
export const DropdownMenuItem = ({ children, ...props }: any) => (
  <div className="relative flex cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm hover:bg-gray-100" {...props}>
    {children}
  </div>
)
export const DropdownMenuSeparator = () => <div className="h-px bg-gray-200 my-1" />

// Progress
export const Progress = ({ value = 0, ...props }: any) => (
  <div className="relative h-4 w-full overflow-hidden rounded-full bg-gray-200" {...props}>
    <div
      className="h-full bg-blue-600 transition-all"
      style={{ width: `${value}%` }}
    />
  </div>
)

// Alert
export const Alert = ({ children, className, ...props }: any) => (
  <div className={cn("relative w-full rounded-lg border p-4", className)} {...props}>
    {children}
  </div>
)
export const AlertDescription = ({ children, className, ...props }: any) => (
  <div className={cn("text-sm", className)} {...props}>
    {children}
  </div>
)
export const AlertTitle = ({ children, className, ...props }: any) => (
  <h5 className={cn("mb-1 font-medium leading-none tracking-tight", className)} {...props}>
    {children}
  </h5>
)

// Avatar
export const Avatar = ({ children, className, ...props }: any) => (
  <div className={cn("relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full", className)} {...props}>
    {children}
  </div>
)
export const AvatarImage = ({ src, alt, ...props }: any) => (
  <img className="aspect-square h-full w-full" src={src} alt={alt} {...props} />
)
export const AvatarFallback = ({ children, ...props }: any) => (
  <div className="flex h-full w-full items-center justify-center rounded-full bg-gray-100" {...props}>
    {children}
  </div>
)

// Separator
export const Separator = ({ className, orientation = "horizontal", ...props }: any) => (
  <div
    className={cn(
      "shrink-0 bg-gray-200",
      orientation === "horizontal" ? "h-[1px] w-full" : "h-full w-[1px]",
      className
    )}
    {...props}
  />
)

// Table
export const Table = ({ children, className, ...props }: any) => (
  <div className="w-full overflow-auto">
    <table className={cn("w-full caption-bottom text-sm", className)} {...props}>
      {children}
    </table>
  </div>
)
export const TableHeader = ({ children, ...props }: any) => (
  <thead className="[&_tr]:border-b" {...props}>{children}</thead>
)
export const TableBody = ({ children, ...props }: any) => (
  <tbody className="[&_tr:last-child]:border-0" {...props}>{children}</tbody>
)
export const TableRow = ({ children, className, ...props }: any) => (
  <tr className={cn("border-b transition-colors hover:bg-gray-50", className)} {...props}>
    {children}
  </tr>
)
export const TableHead = ({ children, className, ...props }: any) => (
  <th className={cn("h-12 px-4 text-left align-middle font-medium text-gray-500", className)} {...props}>
    {children}
  </th>
)
export const TableCell = ({ children, className, ...props }: any) => (
  <td className={cn("p-4 align-middle", className)} {...props}>
    {children}
  </td>
)

// Tooltip
export const TooltipProvider = ({ children }: any) => children
export const Tooltip = ({ children }: any) => <div className="relative inline-block">{children}</div>
export const TooltipTrigger = ({ children }: any) => children
export const TooltipContent = ({ children, className, ...props }: any) => (
  <div
    className={cn(
      "absolute z-50 overflow-hidden rounded-md border bg-gray-900 px-3 py-1.5 text-xs text-white shadow-md",
      className
    )}
    {...props}
  >
    {children}
  </div>
)