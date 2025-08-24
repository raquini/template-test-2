export interface AutoProgressProps {
  isEnabled: boolean;
  onToggle: () => void;
  onTrigger: () => void;
  lastTriggered?: number;
}