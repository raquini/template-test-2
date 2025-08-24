import React, { useState, useEffect } from 'react';
import { projectInitializer } from '../../services/projectInitializer';

interface FilePreview {
  name: string;
  content: string;
  language: string;
}

export const ProjectFiles: React.FC = () => {
  const [files, setFiles] = useState<FilePreview[]>([]);
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [showCopied, setShowCopied] = useState<string | null>(null);

  useEffect(() => {
    const loadFiles = () => {
      const fileList: FilePreview[] = [
        {
          name: 'CLAUDE.md',
          content: projectInitializer.getStoredFile('CLAUDE.md') || '',
          language: 'markdown'
        },
        {
          name: 'CONTEXT.md',
          content: projectInitializer.getStoredFile('CONTEXT.md') || '',
          language: 'markdown'
        },
        {
          name: 'README.md',
          content: projectInitializer.getStoredFile('README.md') || '',
          language: 'markdown'
        },
        {
          name: '.env.local',
          content: projectInitializer.getStoredFile('.env.local') || '',
          language: 'bash'
        }
      ].filter(file => file.content);
      
      setFiles(fileList);
      if (fileList.length > 0 && !selectedFile) {
        setSelectedFile(fileList[0].name);
      }
    };
    
    loadFiles();
  }, [selectedFile]);

  const handleDownload = (file: FilePreview) => {
    const blob = new Blob([file.content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = file.name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopyToClipboard = async (content: string, filename: string) => {
    try {
      await navigator.clipboard.writeText(content);
      setShowCopied(filename);
      setTimeout(() => setShowCopied(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleDownloadAll = () => {
    files.forEach(file => handleDownload(file));
  };

  const selectedFileContent = files.find(f => f.name === selectedFile);

  if (files.length === 0) {
    return (
      <div className="text-center py-12">
        <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <h3 className="text-lg font-medium text-gray-900 mb-1">No Project Files Yet</h3>
        <p className="text-gray-500">Complete the onboarding process to generate project files</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Project Files</h2>
          <button
            onClick={handleDownloadAll}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            Download All Files
          </button>
        </div>
      </div>

      <div className="flex h-[600px]">
        {/* File List Sidebar */}
        <div className="w-64 border-r border-gray-200 bg-gray-50">
          <div className="p-4">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              Generated Files
            </h3>
            <div className="space-y-1">
              {files.map((file) => (
                <button
                  key={file.name}
                  onClick={() => setSelectedFile(file.name)}
                  className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                    selectedFile === file.name
                      ? 'bg-blue-100 text-blue-700 font-medium'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center">
                    {file.name.endsWith('.md') ? (
                      <svg className="w-4 h-4 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    ) : (
                      <svg className="w-4 h-4 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                      </svg>
                    )}
                    {file.name}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* File Content */}
        {selectedFileContent && (
          <div className="flex-1 flex flex-col">
            <div className="border-b border-gray-200 px-6 py-3 bg-gray-50">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <h3 className="font-medium text-gray-900">{selectedFileContent.name}</h3>
                  <span className="ml-3 px-2 py-1 bg-gray-200 text-gray-600 text-xs rounded">
                    {selectedFileContent.language}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleCopyToClipboard(selectedFileContent.content, selectedFileContent.name)}
                    className="px-3 py-1.5 text-gray-600 hover:text-gray-900 border border-gray-300 rounded-md text-sm font-medium hover:bg-gray-50 transition-colors"
                  >
                    {showCopied === selectedFileContent.name ? (
                      <span className="flex items-center text-green-600">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        Copied!
                      </span>
                    ) : (
                      <span className="flex items-center">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                        Copy
                      </span>
                    )}
                  </button>
                  <button
                    onClick={() => handleDownload(selectedFileContent)}
                    className="px-3 py-1.5 text-gray-600 hover:text-gray-900 border border-gray-300 rounded-md text-sm font-medium hover:bg-gray-50 transition-colors"
                  >
                    <span className="flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                      Download
                    </span>
                  </button>
                </div>
              </div>
            </div>
            
            <div className="flex-1 overflow-auto p-6 bg-gray-50">
              <pre className="text-sm text-gray-800 font-mono whitespace-pre-wrap">
                {selectedFileContent.content}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};