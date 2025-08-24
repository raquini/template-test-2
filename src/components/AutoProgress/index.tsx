import { FC } from 'react';
import { AutoProgressProps } from './types';
import { ToggleSwitch } from './ToggleSwitch';
import { Button, Card, CardContent, CardHeader, CardTitle } from "../../lib/ui-lib";

const formatLastTriggered = (lastTriggered: number | undefined): string => {
  if (!lastTriggered) return 'Never';
  const minutes = Math.floor((Date.now() - lastTriggered) / 60000);
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  return `${Math.floor(minutes / 60)}h ago`;
};

export const AutoProgress: FC<AutoProgressProps> = ({
  isEnabled,
  onToggle,
  onTrigger,
  lastTriggered,
}) => (
  <Card>
    <CardHeader className="pb-3">
      <div className="flex items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <span className="text-2xl">🤖</span>
          Auto Progress
        </CardTitle>
        <ToggleSwitch isEnabled={isEnabled} onToggle={onToggle} />
      </div>
    </CardHeader>
    <CardContent>
      <p className="text-sm text-muted-foreground mb-3">
        Automatically progress tasks from "Ready" to "In Development" when capacity is available
      </p>
      <div className="flex items-center justify-between">
        <Button
          onClick={onTrigger}
          disabled={!isEnabled}
          variant={isEnabled ? "outline" : "ghost"}
          size="sm"
        >
          Trigger Now
        </Button>
        {lastTriggered && (
          <span className="text-xs text-muted-foreground">
            Last: {formatLastTriggered(lastTriggered)}
          </span>
        )}
      </div>
    </CardContent>
  </Card>
);