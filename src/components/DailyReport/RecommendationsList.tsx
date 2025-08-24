import { FC } from 'react';

interface RecommendationsListProps {
  recommendations: string[];
}

export const RecommendationsList: FC<RecommendationsListProps> = ({
  recommendations,
}) => {
  if (recommendations.length === 0) return null;

  return (
    <div className="pt-3 border-t">
      <h4 className="text-sm font-semibold text-gray-700 mb-2">
        Recommendations
      </h4>
      <ul className="space-y-1">
        {recommendations.map((rec, index) => (
          <li key={index} className="flex items-start gap-2 text-sm">
            <span className="text-blue-500 mt-0.5">•</span>
            <span className="text-gray-600">{rec}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};