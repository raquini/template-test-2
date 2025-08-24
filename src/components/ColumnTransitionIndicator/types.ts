export interface ColumnTransitionIndicatorProps {
  currentColumn: string;
  targetColumn: string;
  isValid: boolean;
  onTransition?: (targetColumn: string) => void;
}