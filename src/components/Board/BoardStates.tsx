import { FC } from 'react';

const Skeleton = ({ className, ...props }: React.ComponentProps<'div'>) => (
  <div 
    className={`bg-accent animate-pulse rounded-md ${className}`}
    {...props}
  />
);

const Alert = ({ 
  className, 
  variant = 'default',
  ...props 
}: React.ComponentProps<'div'> & { variant?: string }) => {
  const variantClasses = {
    default: 'bg-card text-card-foreground',
    destructive: 'text-destructive bg-card'
  };
  
  return (
    <div 
      role="alert"
      className={`relative w-full rounded-lg border px-4 py-3 text-sm ${variantClasses[variant as keyof typeof variantClasses] || variantClasses.default} ${className}`}
      {...props}
    />
  );
};

const AlertTitle = ({ className, ...props }: React.ComponentProps<'div'>) => (
  <div 
    className={`font-medium tracking-tight ${className}`}
    {...props}
  />
);

const AlertDescription = ({ className, ...props }: React.ComponentProps<'div'>) => (
  <div 
    className={`text-sm ${className}`}
    {...props}
  />
);

export const BoardLoading: FC = () => (
  <div className="flex items-center justify-center h-full p-8">
    <div className="w-full max-w-md space-y-4">
      <Skeleton className="h-8 w-3/4" />
      <Skeleton className="h-4 w-full" />
      <div className="grid grid-cols-3 gap-4">
        <Skeleton className="h-32" />
        <Skeleton className="h-32" />
        <Skeleton className="h-32" />
      </div>
    </div>
  </div>
);

export const BoardNotFound: FC = () => (
  <div className="flex items-center justify-center h-full p-8">
    <Alert variant="destructive" className="max-w-md">
      <AlertTitle>Board not found</AlertTitle>
      <AlertDescription>
        The requested board could not be found. Please check the board ID and try again.
      </AlertDescription>
    </Alert>
  </div>
);