import { FC } from 'react';
import { ColumnTransitionIndicatorProps } from './types';
import { Button } from "../../lib/ui-lib";

export const ColumnTransitionIndicator: FC<ColumnTransitionIndicatorProps> = ({
  currentColumn,
  targetColumn,
  isValid,
  onTransition,
}) => {
  const getArrowColor = (): string => {
    if (!isValid) return 'text-red-500';
    return 'text-green-500';
  };

  const handleClick = (): void => {
    if (isValid && onTransition) {
      onTransition(targetColumn);
    }
  };

  return (
    <Button
      onClick={handleClick}
      disabled={!isValid}
      variant={isValid ? "secondary" : "outline"}
      className={`
        px-3 py-1 rounded-lg text-sm font-medium
        flex items-center gap-2 transition-all
        ${isValid 
          ? 'bg-green-50 hover:bg-green-100 cursor-pointer' 
          : 'bg-gray-50 cursor-not-allowed opacity-50'
        }
      `}
      title={isValid 
        ? `Move to ${targetColumn}` 
        : `Cannot move from ${currentColumn} to ${targetColumn}`
      }
    >
      <span className={getArrowColor()}>→</span>
      <span className={isValid ? 'text-gray-700' : 'text-gray-400'}>
        {targetColumn}
      </span>
    </Button>
  );
};