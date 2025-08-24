import { FC } from 'react';
import { Switch } from "../../lib/ui-lib";

interface ToggleSwitchProps {
  isEnabled: boolean;
  onToggle: () => void;
}

export const ToggleSwitch: FC<ToggleSwitchProps> = ({
  isEnabled,
  onToggle,
}) => (
  <Switch
    checked={isEnabled}
    onCheckedChange={onToggle}
  />
);