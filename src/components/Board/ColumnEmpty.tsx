import { FC } from 'react';

const Skeleton = ({ className, ...props }: React.ComponentProps<'div'>) => (
  <div 
    className={`bg-accent animate-pulse rounded-md ${className}`}
    {...props}
  />
);

interface ColumnEmptyProps {
  description: string;
  isLoading?: boolean;
}

export const ColumnEmpty: FC<ColumnEmptyProps> = ({ description, isLoading }) => {
  if (isLoading) {
    return (
      <div className="space-y-2 p-2">
        <Skeleton className="h-20 w-full" />
        <Skeleton className="h-20 w-full" />
        <Skeleton className="h-20 w-full" />
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-8">
      <div className="text-gray-400 text-sm text-center">
        <p>{description}</p>
        <p className="mt-2">Drop tasks here</p>
      </div>
    </div>
  );
};