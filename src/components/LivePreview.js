import React from 'react';
import { SandpackProvider, SandpackPreview, SandpackLayout } from '@codesandbox/sandpack-react';

const LivePreview = ({ files }) => {
  // Convert our files format to Sandpack format
  const sandpackFiles = Object.keys(files).reduce((acc, filePath) => {
    // Only include files (not folders)
    if (files[filePath].type === 'file') {
      acc[filePath] = {
        code: files[filePath].code,
        hidden: files[filePath].hidden
      };
    }
    return acc;
  }, {});

  // Ensure there's always an App.js file for Sandpack to run
  if (!sandpackFiles['/App.js'] && !sandpackFiles['/src/App.js']) {
    // Create a default App.js if none exists
    sandpackFiles['/App.js'] = {
      code: `import React from 'react';

export default function App() {
  return (
    <div>
      <h1>Welcome to CipherStudio</h1>
      <p>Select a file to start editing, or create a new App.js file.</p>
    </div>
  );
}`
    };
  }

  return (
    <div className="flex flex-col w-1/2 bg-white border-l border-gray-300">
      {/* Preview Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-gray-800 border-b border-gray-700">
        <h3 className="text-sm font-medium text-white">LIVE PREVIEW</h3>
        <div className="flex items-center space-x-2 text-xs text-gray-400">
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span>Running</span>
          </div>
        </div>
      </div>

      {/* Preview Content */}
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
        >
          <SandpackLayout>
            <SandpackPreview 
              showNavigator={true}
              showRefreshButton={true}
              style={{ height: '100%' }}
            />
          </SandpackLayout>
        </SandpackProvider>
      </div>
    </div>
  );
};

export default LivePreview;