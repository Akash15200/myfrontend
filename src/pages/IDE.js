import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { projectsAPI } from '../services/api';
import FileExplorer from '../components/FileExplorer';
import CodeEditor from '../components/CodeEditor';
import LivePreview from '../components/LivePreview';
import Header from '../components/Header';

const IDE = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const [files, setFiles] = useState({});
  const [activeFile, setActiveFile] = useState('/App.js');
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  // Wrap loadProject in useCallback to fix useEffect dependency warning
  const loadProject = useCallback(async () => {
    try {
      const response = await projectsAPI.getById(projectId);
      const projectData = response.data;
      setProject(projectData);

      // Convert project files to our format
      if (projectData.files && projectData.files.length > 0) {
        const filesObj = {};
        projectData.files.forEach(file => {
          filesObj[file.path] = {
            code: file.content,
            hidden: false,
            active: file.path === '/App.js'
          };
        });
        setFiles(filesObj);
      }
    } catch (error) {
      console.error('Error loading project:', error);
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  }, [projectId, navigate]);

  useEffect(() => {
    loadProject();
  }, [loadProject]); // Now loadProject is a dependency but it's memoized

  const handleBackToDashboard = () => {
    navigate('/dashboard');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-900">
        <div className="text-xl text-white">Loading project...</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen text-white bg-gray-900">
      <Header onBack={handleBackToDashboard} projectName={project?.name} />
      <div className="flex flex-1 overflow-hidden">
        <FileExplorer 
          files={files} 
          setFiles={setFiles}
          activeFile={activeFile}
          setActiveFile={setActiveFile}
          projectId={projectId}
        />
        <CodeEditor 
          files={files}
          activeFile={activeFile}
          projectId={projectId}
        />
        <LivePreview files={files} />
      </div>
    </div>
  );
};

export default IDE;