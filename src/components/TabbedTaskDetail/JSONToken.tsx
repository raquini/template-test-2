import { FC } from 'react';

export interface TokenProps {
  type: 'string' | 'number' | 'boolean' | 'null' | 'key' | 'punctuation' | 'default';
  value: string;
}

export const JSONToken: FC<TokenProps> = ({ type, value }) => {
  const colorClasses = {
    string: 'text-green-600',
    number: 'text-purple-600',
    boolean: 'text-blue-600 font-semibold',
    null: 'text-gray-500 font-semibold',
    key: 'text-cyan-600',
    punctuation: 'text-gray-500',
    default: 'text-gray-700'
  };

  return <span className={colorClasses[type] || colorClasses.default}>{value}</span>;
};