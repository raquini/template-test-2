import { FC } from 'react';

interface DistributionItem {
  column: string;
  count: number;
  label: string;
}

interface ColumnDistributionProps {
  distribution: DistributionItem[];
}

export const ColumnDistribution: FC<ColumnDistributionProps> = ({ distribution }) => {
  const maxCount = Math.max(...distribution.map(item => item.count), 1);

  if (distribution.length === 0) {
    return (
      <div className="bg-white rounded-lg p-6 shadow-sm">
        <h3 className="text-lg font-semibold mb-4 text-gray-800">
          Task Distribution
        </h3>
        <div className="text-gray-500 text-center py-8">
          No data available
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm">
      <h3 className="text-lg font-semibold mb-4 text-gray-800">
        Task Distribution
      </h3>
      
      <div className="space-y-3">
        {distribution.map((item) => {
          const barWidth = maxCount > 0 
            ? `${(item.count / maxCount) * 100}%`
            : '0%';
          
          return (
            <div key={item.column} className="space-y-1">
              <div className="flex justify-between text-sm">
                <span className="text-gray-700">{item.label}</span>
                <span 
                  className="text-gray-600 font-medium"
                  data-testid={`count-${item.column}`}
                >
                  {item.count}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded h-6">
                <div
                  data-testid={`bar-${item.column}`}
                  className="bg-blue-500 h-6 rounded transition-all duration-300"
                  style={{ width: barWidth }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};