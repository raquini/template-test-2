import { FC } from 'react';

interface AcceptanceSectionProps {
  criteria: string[];
}

export const AcceptanceSection: FC<AcceptanceSectionProps> = ({ criteria }) => (
  <ul className="space-y-1">
    {criteria?.map((criterion: string, index: number) => (
      <li key={index} className="flex items-start gap-2">
        <span className="text-green-500 mt-0.5">•</span>
        <span className="text-sm text-gray-600">{criterion}</span>
      </li>
    ))}
  </ul>
);