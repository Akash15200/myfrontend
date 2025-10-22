import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import IDE from './pages/IDE';
import FileExplorer from './components/FileExplorer';
import CodeEditor from './components/CodeEditor';
import LivePreview from './components/LivePreview';
import Header from './components/Header';
import './index.css';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('cipherstudio_token');
  return token ? children : <Navigate to="/login" />;
};

// Public Route Component (redirect to dashboard if already logged in)
const PublicRoute = ({ children }) => {
  const token = localStorage.getItem('cipherstudio_token');
  return !token ? children : <Navigate to="/dashboard" />;
};

// Your original IDE component for demo purposes
function DemoIDE() {
  const [files, setFiles] = useState({
    '/App.js': {
      code: `import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <h1>Welcome to CipherStudio!</h1>
      <p>Start coding to see magic happen ✨</p>
    </div>
  );
}

export default App;`,
      hidden: false,
      active: true,
      type: 'file',
      parent: '/'
    },
    '/index.js': {
      code: `import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);`,
      hidden: false,
      active: false,
      type: 'file',
      parent: '/'
    },
    '/styles.css': {
      code: `body {
  font-family: Arial, sans-serif;
  margin: 0;
  padding: 20px;
  background: #f5f5f5;
}

.App {
  text-align: center;
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}`,
      hidden: false,
      active: false,
      type: 'file',
      parent: '/'
    },
    '/src': {
      code: '',
      hidden: false,
      active: false,
      type: 'folder',
      parent: '/',
      children: []
    },
    '/src/components': {
      code: '',
      hidden: false,
      active: false,
      type: 'folder',
      parent: '/src',
      children: []
    },
    '/src/components/Button.js': {
      code: `import React from 'react';

const Button = ({ children, onClick }) => {
  return (
    <button 
      onClick={onClick}
      style={{
        padding: '10px 20px',
        backgroundColor: '#007acc',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer'
      }}
    >
      {children}
    </button>
  );
};

export default Button;`,
      hidden: false,
      active: false,
      type: 'file',
      parent: '/src/components'
    },
    '/public': {
      code: '',
      hidden: false,
      active: false,
      type: 'folder',
      parent: '/',
      children: []
    },
    '/public/index.html': {
      code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CipherStudio App</title>
</head>
<body>
    <div id="root"></div>
</body>
</html>`,
      hidden: false,
      active: false,
      type: 'file',
      parent: '/public'
    }
  });

  const [activeFile, setActiveFile] = useState('/App.js');

  return (
    <div className="flex flex-col h-screen text-white bg-gray-900">
      <Header showAuthButtons={true} />
      <div className="flex flex-1 overflow-hidden">
        <FileExplorer 
          files={files} 
          setFiles={setFiles}
          activeFile={activeFile}
          setActiveFile={setActiveFile}
          projectName="CipherStudio Project"
        />
        <CodeEditor 
          files={files}
          activeFile={activeFile}
        />
        <LivePreview files={files} />
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Public Routes */}
          <Route 
            path="/login" 
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            } 
          />
          <Route 
            path="/register" 
            element={
              <PublicRoute>
                <Register />
              </PublicRoute>
            } 
          />
          
          {/* Protected Routes */}
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/ide/:projectId" 
            element={
              <ProtectedRoute>
                <IDE />
              </ProtectedRoute>
            } 
          />
          
          {/* Default Route */}
          <Route path="/" element={<Navigate to="/dashboard" />} />
          
          {/* Fallback Route - This will show your original IDE for direct access */}
          <Route 
            path="/demo" 
            element={<DemoIDE />} 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;