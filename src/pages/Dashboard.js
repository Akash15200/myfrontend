import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { projectsAPI } from '../services/api';
import { FaPlus, FaCode, FaSignOutAlt, FaFolder, FaTrash, FaPlay } from 'react-icons/fa';

const Dashboard = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem('cipherstudio_user') || '{}');

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const response = await projectsAPI.getAll();
      setProjects(response.data);
    } catch (error) {
      console.error('Error loading projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProject = async (e) => {
    e.preventDefault();
    if (!newProjectName.trim()) return;

    try {
      const response = await projectsAPI.create({
        name: newProjectName,
        description: 'My new React project',
        files: [
          {
            name: 'App.js',
            path: '/App.js',
            type: 'file',
            content: `import React from 'react';

function App() {
  return (
    <div className="App">
      <h1>Welcome to ${newProjectName}!</h1>
      <p>Start coding to see magic happen ✨</p>
    </div>
  );
}

export default App;`
          },
          {
            name: 'index.js',
            path: '/index.js',
            type: 'file',
            content: `import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);`
          }
        ]
      });

      setProjects([...projects, response.data]);
      setNewProjectName('');
      setShowCreateModal(false);
      
      // Navigate to the new project
      navigate(`/ide/${response.data._id || response.data.id}`);
    } catch (error) {
      console.error('Error creating project:', error);
    }
  };

  const handleDeleteProject = async (projectId) => {
    if (!window.confirm('Are you sure you want to delete this project?')) return;

    try {
      await projectsAPI.delete(projectId);
      setProjects(projects.filter(p => p._id !== projectId && p.id !== projectId));
    } catch (error) {
      console.error('Error deleting project:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('cipherstudio_token');
    localStorage.removeItem('cipherstudio_user');
    navigate('/login');
  };

  const openProject = (projectId) => {
    navigate(`/ide/${projectId}`);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-900">
        <div className="text-xl text-white">Loading your projects...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen text-white bg-gray-900">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700">
        <div className="container px-6 py-4 mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <FaCode className="text-2xl text-blue-500" />
              <h1 className="text-2xl font-bold">CipherStudio</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-300">Welcome, {user.username}</span>
              <button
                onClick={handleLogout}
                className="flex items-center px-4 py-2 space-x-2 transition-colors bg-red-600 rounded-lg hover:bg-red-700"
              >
                <FaSignOutAlt />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container px-6 py-8 mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold">Your Projects</h2>
          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center px-6 py-3 space-x-2 transition-colors bg-blue-600 rounded-lg hover:bg-blue-700"
          >
            <FaPlus />
            <span>New Project</span>
          </button>
        </div>

        {/* Projects Grid */}
        {projects.length === 0 ? (
          <div className="py-16 text-center">
            <FaFolder className="mx-auto mb-4 text-6xl text-gray-500" />
            <h3 className="mb-2 text-xl text-gray-400">No projects yet</h3>
            <p className="mb-6 text-gray-500">Create your first project to start coding</p>
            <button
              onClick={() => setShowCreateModal(true)}
              className="px-6 py-3 transition-colors bg-blue-600 rounded-lg hover:bg-blue-700"
            >
              Create Project
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map(project => (
              <div key={project._id || project.id} className="p-6 transition-colors bg-gray-800 border border-gray-700 rounded-lg hover:border-blue-500">
                <div className="flex items-start justify-between mb-4">
                  <FaFolder className="text-2xl text-blue-400" />
                  <button
                    onClick={() => handleDeleteProject(project._id || project.id)}
                    className="text-gray-400 transition-colors hover:text-red-400"
                  >
                    <FaTrash />
                  </button>
                </div>
                <h3 className="mb-2 text-xl font-semibold">{project.name}</h3>
                <p className="mb-4 text-sm text-gray-400">
                  {project.description || 'No description'}
                </p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>
                    {new Date(project.createdAt).toLocaleDateString()}
                  </span>
                  <span>
                    {project.files?.length || 0} files
                  </span>
                </div>
                <div className="flex mt-4 space-x-3">
                  <button
                    onClick={() => openProject(project._id || project.id)}
                    className="flex items-center justify-center flex-1 px-4 py-2 space-x-2 transition-colors bg-green-600 rounded hover:bg-green-700"
                  >
                    <FaPlay />
                    <span>Open</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Create Project Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
          <div className="w-full max-w-md p-6 bg-gray-800 rounded-lg">
            <h3 className="mb-4 text-xl font-bold">Create New Project</h3>
            <form onSubmit={handleCreateProject}>
              <div className="mb-4">
                <label className="block mb-2 text-sm font-medium text-gray-300">
                  Project Name
                </label>
                <input
                  type="text"
                  value={newProjectName}
                  onChange={(e) => setNewProjectName(e.target.value)}
                  className="w-full px-3 py-2 text-white bg-gray-700 border border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter project name"
                  autoFocus
                />
              </div>
              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 text-gray-300 transition-colors hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 transition-colors bg-blue-600 rounded hover:bg-blue-700"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;