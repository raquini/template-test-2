import { FC, useState, useMemo } from 'react';
import { JSONViewProps } from './types';
import { JSONSyntaxHighlighter } from './JSONSyntaxHighlighter';
import { transformTaskToAIFormat } from '../../utils/taskToAIFormat';
import { Button } from "../../lib/ui-lib";

export const JSONView: FC<JSONViewProps> = ({ task }) => {
  const [copied, setCopied] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  const aiExecutableTask = useMemo(() => 
    transformTaskToAIFormat(task), [task]
  );
  
  const formattedJSON = useMemo(() => 
    JSON.stringify(aiExecutableTask, null, 2), [aiExecutableTask]
  );

  const filteredJSON = useMemo(() => {
    if (!searchTerm) return formattedJSON;
    
    try {
      const taskObj = JSON.parse(formattedJSON);
      const filtered = Object.entries(taskObj).reduce((acc, [key, value]) => {
        if (key.toLowerCase().includes(searchTerm.toLowerCase()) ||
            JSON.stringify(value).toLowerCase().includes(searchTerm.toLowerCase())) {
          acc[key] = value;
        }
        return acc;
      }, {} as any);
      return JSON.stringify(filtered, null, 2);
    } catch {
      return formattedJSON;
    }
  }, [formattedJSON, searchTerm]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(formattedJSON);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          placeholder="Search JSON..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 px-3 py-2 bg-white border border-gray-300 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400"
        />
        <Button
          onClick={handleCopy}
          variant={copied ? "default" : "default"}
          className={`${
            copied 
              ? 'bg-green-600 hover:bg-green-700 text-white border-green-700' 
              : 'bg-blue-600 hover:bg-blue-700 text-white border-blue-700'
          }`}
        >
          {copied ? '✓ Copied!' : '📋 Copy JSON'}
        </Button>
      </div>
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 overflow-auto max-h-[500px]">
        <JSONSyntaxHighlighter json={filteredJSON} />
      </div>
    </div>
  );
};