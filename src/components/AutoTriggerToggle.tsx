import { FC, useState, useEffect } from 'react';
import { useQuery, useMutation } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { Button } from "../lib/ui-lib";

export const AutoTriggerToggle: FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const config = useQuery(api.autoTrigger.getAutoTriggerConfig);
  const setConfig = useMutation(api.autoTrigger.setAutoTriggerConfig);
  
  const handleToggle = async () => {
    if (config) {
      await setConfig({ enabled: !config.enabled });
    }
  };
  
  if (!config) return null;
  
  return (
    <>
      <Button
        onClick={() => setIsOpen(true)}
        variant="outline"
        className={`
          px-3 py-1.5 rounded-lg text-sm font-medium transition-all flex items-center gap-2
          ${config.enabled 
            ? 'bg-green-100 text-green-700 hover:bg-green-200' 
            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }
        `}
        title={config.description}
      >
        <span className="text-xs">🤖</span>
        Auto-PR: {config.enabled ? 'ON' : 'OFF'}
      </Button>
      
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <h3 className="text-lg font-semibold mb-4">
              Automatic GitHub Workflow Configuration
            </h3>
            
            <div className="mb-6">
              <p className="text-sm text-gray-600 mb-4">
                When enabled, tasks moved to the "Human Approved" column will automatically:
              </p>
              <ul className="text-sm text-gray-700 space-y-1 ml-4">
                <li>• Create a feature branch</li>
                <li>• Commit task documentation</li>
                <li>• Update CHANGELOG</li>
                <li>• Create a Pull Request</li>
                <li>• Move to "Done" column</li>
              </ul>
            </div>
            
            <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg">
              <span className="font-medium">Auto-trigger is currently:</span>
              <Button
                onClick={handleToggle}
                variant="ghost"
                size="sm"
                className={`
                  relative inline-flex h-6 w-11 items-center rounded-full transition-colors p-0
                  ${config.enabled ? 'bg-green-600' : 'bg-gray-300'}
                `}
              >
                <span
                  className={`
                    inline-block h-4 w-4 transform rounded-full bg-white transition-transform
                    ${config.enabled ? 'translate-x-6' : 'translate-x-1'}
                  `}
                />
              </Button>
            </div>
            
            {config.enabled && (
              <div className="p-3 bg-green-50 border border-green-200 rounded-lg mb-4">
                <p className="text-sm text-green-800">
                  ✅ Automatic workflow is <strong>ENABLED</strong>
                </p>
                <p className="text-xs text-green-700 mt-1">
                  Tasks will be processed automatically when approved
                </p>
              </div>
            )}
            
            {!config.enabled && (
              <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg mb-4">
                <p className="text-sm text-yellow-800">
                  ⚠️ Automatic workflow is <strong>DISABLED</strong>
                </p>
                <p className="text-xs text-yellow-700 mt-1">
                  Use the Git Workflow button to manually create PRs
                </p>
              </div>
            )}
            
            <div className="flex justify-end gap-3">
              <Button
                onClick={() => setIsOpen(false)}
                variant="ghost"
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};