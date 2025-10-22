import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSave, FaFolderOpen, FaSun, FaMoon, FaCode, FaArrowLeft, FaUser, FaSignOutAlt } from 'react-icons/fa';

const Header = ({ onBack, projectName, showAuthButtons = false }) => {
  const [isDark, setIsDark] = useState(true);
  const navigate = useNavigate();
  
  // Check if user is logged in
  const user = JSON.parse(localStorage.getItem('cipherstudio_user') || '{}');

  // Initialize theme from localStorage or default to dark
  useEffect(() => {
    const savedTheme = localStorage.getItem('cipherstudio_theme');
    if (savedTheme) {
      const theme = JSON.parse(savedTheme);
      setIsDark(theme);
      applyTheme(theme);
    } else {
      applyTheme(true); // Default to dark
    }
  }, []);

  const applyTheme = (darkMode) => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
      document.body.style.backgroundColor = '#1f2937';
      document.body.style.color = '#f9fafb';
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
      document.body.style.backgroundColor = '#ffffff';
      document.body.style.color = '#1f2937';
    }
  };

  const saveProject = () => {
    const projectData = {
      files: {},
      lastSaved: new Date().toISOString(),
      name: projectName || 'My CipherStudio Project'
    };
    localStorage.setItem('cipherstudio-project', JSON.stringify(projectData));
    
    // Show success message
    const now = new Date().toLocaleTimeString();
    alert(`✅ Project saved successfully at ${now}`);
  };

  const loadProject = () => {
    const saved = localStorage.getItem('cipherstudio-project');
    if (saved) {
      const project = JSON.parse(saved);
      const time = new Date(project.lastSaved).toLocaleTimeString();
      alert(`📁 Project loaded! Last saved: ${time}`);
      // We'll implement actual loading later
    } else {
      alert('❌ No saved project found!');
    }
  };

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    localStorage.setItem('cipherstudio_theme', JSON.stringify(newTheme));
    applyTheme(newTheme);
  };

  const handleLogout = () => {
    localStorage.removeItem('cipherstudio_token');
    localStorage.removeItem('cipherstudio_user');
    navigate('/login');
  };

  return (
    <header className={`flex items-center justify-between px-6 py-3 border-b shadow-lg transition-all duration-300 ${
      isDark 
        ? 'bg-gray-800 border-gray-700 text-white' 
        : 'bg-white border-gray-200 text-gray-900'
    }`}>
      
      {/* Left Section */}
      <div className="flex items-center space-x-4">
        {/* Back button for IDE pages */}
        {onBack && (
          <button
            onClick={onBack}
            className={`flex items-center space-x-2 transition-colors ${
              isDark ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <FaArrowLeft />
            <span>Back</span>
          </button>
        )}
        
        <div className="flex items-center space-x-2">
          <FaCode className={`text-xl ${isDark ? 'text-blue-500' : 'text-blue-600'}`} />
          <h1 className="text-xl font-bold">
            CipherStudio
          </h1>
        </div>
        
        {/* Project name badge */}
        {projectName && (
          <div className={`px-2 py-1 text-xs rounded ${
            isDark ? 'text-gray-400 bg-gray-700' : 'text-gray-600 bg-gray-200'
          }`}>
            {projectName}
          </div>
        )}
        
        <div className={`px-2 py-1 text-xs rounded ${
          isDark ? 'text-gray-400 bg-gray-700' : 'text-gray-600 bg-gray-200'
        }`}>
          v1.0.0
        </div>
      </div>

      {/* Center Section */}
      <div className="flex items-center space-x-2">
        <div className={`text-sm ${
          isDark ? 'text-gray-300' : 'text-gray-600'
        }`}>
          React IDE
        </div>
        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
      </div>

      {/* Right Section - Actions */}
      <div className="flex items-center space-x-3">
        {/* User info if logged in */}
        {user.username && (
          <div className={`flex items-center space-x-2 text-sm ${
            isDark ? 'text-gray-300' : 'text-gray-600'
          }`}>
            <FaUser className={isDark ? 'text-blue-400' : 'text-blue-600'} />
            <span>{user.username}</span>
          </div>
        )}

        {/* Save/Load buttons - only show in demo mode or when specified */}
        {showAuthButtons && (
          <>
            <button 
              onClick={saveProject}
              className="flex items-center px-4 py-2 space-x-2 text-sm font-medium text-white transition-colors bg-blue-600 rounded-lg hover:bg-blue-700"
            >
              <FaSave />
              <span>Save</span>
            </button>
            
            <button 
              onClick={loadProject}
              className="flex items-center px-4 py-2 space-x-2 text-sm font-medium text-white transition-colors bg-green-600 rounded-lg hover:bg-green-700"
            >
              <FaFolderOpen />
              <span>Load</span>
            </button>
          </>
        )}

        {/* Theme toggle */}
        <button 
          onClick={toggleTheme}
          className={`flex items-center p-2 space-x-2 transition-colors rounded-lg ${
            isDark 
              ? 'bg-gray-600 text-white hover:bg-gray-700' 
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
          title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {isDark ? <FaSun /> : <FaMoon />}
        </button>

        {/* Logout button if user is logged in */}
        {user.username && (
          <button 
            onClick={handleLogout}
            className="flex items-center px-4 py-2 space-x-2 text-sm font-medium text-white transition-colors bg-red-600 rounded-lg hover:bg-red-700"
          >
            <FaSignOutAlt />
            <span>Logout</span>
          </button>
        )}
      </div>
    </header>
  );
};

export default Header;