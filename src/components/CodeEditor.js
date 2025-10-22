import React from 'react';
import { SandpackProvider, SandpackCodeEditor, SandpackLayout } from '@codesandbox/sandpack-react';

const CodeEditor = ({ files, activeFile }) => {
  // Convert our files format to Sandpack format
  const sandpackFiles = Object.keys(files).reduce((acc, filePath) => {
    // Only include files (not folders) and ensure proper paths
    if (files[filePath].type === 'file') {
      acc[filePath] = {
        code: files[filePath].code,
        hidden: files[filePath].hidden
      };
    }
    return acc;
  }, {});

  // Safe handling of activeFile
  const safeActiveFile = activeFile || '/App.js';
  const fileName = safeActiveFile.split('/').pop();

  return (
    <div className="flex flex-col flex-1 bg-gray-900">
      {/* Editor Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-gray-800 border-b border-gray-700">
        <div className="flex items-center space-x-2">
          <span className="text-sm font-medium text-gray-300">Editor</span>
          <span className="px-2 py-1 text-xs text-gray-500 bg-gray-700 rounded">
            {fileName}
          </span>
          <span className="text-xs text-gray-400">
            {safeActiveFile}
          </span>
        </div>
        <div className="text-xs text-gray-500">
          React • Sandpack
        </div>
      </div>

      {/* Code Editor */}
      <div className="flex-1">
        <SandpackProvider
          template="react"
          files={sandpackFiles}
          customSetup={{
            dependencies: {
              "react": "^18.0.0",
              "react-dom": "^18.0.0",
              "react-scripts": "^4.0.0",
            }
          }}
          options={{
            activeFile: safeActiveFile,
            visibleFiles: Object.keys(sandpackFiles),
          }}
        >
          <SandpackLayout>
            <SandpackCodeEditor
              showTabs={true}
              showLineNumbers={true}
              showInlineErrors={true}
              wrapContent={true}
              closableTabs={true}
              style={{ height: '100%' }}
            />
          </SandpackLayout>
        </SandpackProvider>
      </div>
    </div>
  );
};

export default CodeEditor;