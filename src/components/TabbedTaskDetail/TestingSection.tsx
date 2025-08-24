import { FC } from 'react';

interface TestingSectionProps {
  testSpecs: any;
}

export const TestingSection: FC<TestingSectionProps> = ({ testSpecs }) => (
  <div className="space-y-2">
    {testSpecs.unit && (
      <div>
        <h4 className="font-medium text-gray-700">Unit Tests</h4>
        <p className="text-sm text-gray-600">{testSpecs.unit.description}</p>
        <p className="text-sm text-gray-500">Coverage: {testSpecs.unit.coverage}%</p>
      </div>
    )}
    {testSpecs.integration && (
      <div>
        <h4 className="font-medium text-gray-700">Integration Tests</h4>
        <p className="text-sm text-gray-600">{testSpecs.integration.description}</p>
      </div>
    )}
  </div>
);