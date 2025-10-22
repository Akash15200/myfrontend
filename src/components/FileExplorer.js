import React, { useState } from 'react';
import { FaFileCode, FaFolder, FaFolderOpen, FaJs, FaCss3Alt, FaHtml5, FaChevronRight, FaChevronDown, FaCode } from 'react-icons/fa';

const FileExplorer = ({ files, setFiles, activeFile, setActiveFile, projectName = "CipherStudio Project" }) => {
  const [expandedFolders, setExpandedFolders] = useState({
    '/': true, // Root expanded by default
    '/src': true,
    '/public': true
  });

  const getFileIcon = (fileName, isFolder = false) => {
    if (isFolder) {
      return expandedFolders[fileName] ? <FaFolderOpen className="text-blue-400" /> : <FaFolder className="text-blue-400" />;
    }
    if (fileName.endsWith('.js') || fileName.endsWith('.jsx')) {
      return <FaJs className="text-yellow-400" />;
    } else if (fileName.endsWith('.css')) {
      return <FaCss3Alt className="text-blue-400" />;
    } else if (fileName.endsWith('.html')) {
      return <FaHtml5 className="text-orange-400" />;
    } else if (fileName.endsWith('.json')) {
      return <FaFileCode className="text-green-400" />;
    } else {
      return <FaFileCode className="text-gray-400" />;
    }
  };

  const toggleFolder = (folderPath) => {
    setExpandedFolders(prev => ({
      ...prev,
      [folderPath]: !prev[folderPath]
    }));
  };

  const createNewFile = (parentPath = '') => {
    const fileName = prompt('Enter file name (e.g., Component.js):');
    if (fileName) {
      const fullPath = parentPath && parentPath !== '/' ? `${parentPath}/${fileName}` : `/${fileName}`;
      
      // Default content based on file type
      let defaultContent = '';
      if (fileName.endsWith('.js') || fileName.endsWith('.jsx')) {
        const componentName = fileName.split('.')[0];
        defaultContent = `import React from 'react';

function ${componentName}() {
  return (
    <div>
      <h2>${componentName} Component</h2>
      <p>This is the ${componentName} component.</p>
    </div>
  );
}

export default ${componentName};`;
      } else if (fileName.endsWith('.css')) {
        defaultContent = `/* ${fileName} styles */
.container {
  padding: 20px;
  font-family: Arial, sans-serif;
}`;
      } else if (fileName.endsWith('.html')) {
        defaultContent = `<!DOCTYPE html>
<html>
<head>
    <title>Document</title>
</head>
<body>
    <div id="root"></div>
</body>
</html>`;
      } else {
        defaultContent = `// ${fileName} file`;
      }

      setFiles(prev => ({
        ...prev,
        [fullPath]: {
          code: defaultContent,
          hidden: false,
          active: false,
          type: 'file',
          parent: parentPath || '/'
        }
      }));
      
      setActiveFile(fullPath);
    }
  };

  const createNewFolder = (parentPath = '') => {
    const folderName = prompt('Enter folder name:');
    if (folderName) {
      const fullPath = parentPath && parentPath !== '/' ? `${parentPath}/${folderName}` : `/${folderName}`;
      setFiles(prev => ({
        ...prev,
        [fullPath]: {
          code: '',
          hidden: false,
          active: false,
          type: 'folder',
          parent: parentPath || '/',
          children: []
        }
      }));
      // Auto-expand the new folder
      setExpandedFolders(prev => ({
        ...prev,
        [fullPath]: true
      }));
    }
  };

  const renameFile = (filePath, e) => {
    e.stopPropagation();
    const currentFileName = filePath.split('/').pop();
    const newName = prompt('Enter new name:', currentFileName);
    
    if (newName && newName !== currentFileName) {
      const parentPath = filePath.split('/').slice(0, -1).join('/') || '/';
      const newFilePath = parentPath !== '/' ? `${parentPath}/${newName}` : `/${newName}`;
      
      setFiles(prev => {
        const newFiles = { ...prev };
        
        if (newFiles[filePath]) {
          newFiles[newFilePath] = {
            ...newFiles[filePath],
            code: newFiles[filePath].type === 'file' ? 
              newFiles[filePath].code.replace(
                new RegExp(`\\b${currentFileName.split('.')[0]}\\b`, 'g'),
                newName.split('.')[0]
              ) : newFiles[filePath].code
          };
          delete newFiles[filePath];
          
          if (newFiles[filePath].type === 'folder') {
            Object.keys(newFiles).forEach(path => {
              if (path.startsWith(filePath + '/')) {
                const newPath = path.replace(filePath, newFilePath);
                newFiles[newPath] = { ...newFiles[path] };
                delete newFiles[path];
              }
            });
          }
        }
        
        return newFiles;
      });
      
      if (activeFile === filePath || activeFile.startsWith(filePath + '/')) {
        const newActivePath = activeFile.replace(filePath, newFilePath);
        setActiveFile(newActivePath);
      }
    }
  };

  const deleteFile = (filePath, e) => {
    e.stopPropagation();
    if (Object.keys(files).length > 1) {
      const fileToDelete = files[filePath];
      
      const fileCount = Object.values(files).filter(f => f.type === 'file').length;
      if (fileToDelete.type === 'file' && fileCount <= 1) {
        alert('Cannot delete the last file!');
        return;
      }

      setFiles(prev => {
        const newFiles = { ...prev };
        delete newFiles[filePath];
        
        if (fileToDelete.type === 'folder') {
          Object.keys(newFiles).forEach(path => {
            if (path.startsWith(filePath + '/')) {
              delete newFiles[path];
            }
          });
        }
        
        return newFiles;
      });
      
      if (activeFile === filePath || activeFile.startsWith(filePath + '/')) {
        const remainingFiles = Object.keys(files).filter(path => 
          path !== filePath && !path.startsWith(filePath + '/') && files[path].type === 'file'
        );
        if (remainingFiles.length > 0) {
          setActiveFile(remainingFiles[0]);
        } else {
          setActiveFile('/App.js');
        }
      }
    }
  };

  const startCreatingNewItem = (type, parentPath = '') => {
    if (type === 'file') {
      createNewFile(parentPath);
    } else if (type === 'folder') {
      createNewFolder(parentPath);
    }
  };

  // Build file tree structure
  const buildFileTree = () => {
    const root = { name: projectName, path: '/', type: 'folder', children: [] };
    
    Object.keys(files).forEach(path => {
      if (path === '/') return;
      
      const parts = path.split('/').filter(part => part !== '');
      let currentLevel = root;
      
      parts.forEach((part, index) => {
        const currentPath = '/' + parts.slice(0, index + 1).join('/');
        const isFile = index === parts.length - 1 && files[path].type === 'file';
        
        let existingNode = currentLevel.children.find(child => child.name === part);
        
        if (!existingNode) {
          const newNode = {
            name: part,
            path: currentPath,
            type: isFile ? 'file' : 'folder',
            children: []
          };
          currentLevel.children.push(newNode);
          existingNode = newNode;
        }
        
        currentLevel = existingNode;
      });
    });
    
    return root;
  };

  // Recursive component to render file tree
  const renderFileTree = (node, depth = 0, isRoot = false) => {
    const paddingLeft = depth * 16 + (isRoot ? 8 : 12);
    const isExpanded = expandedFolders[node.path];

    if (node.type === 'file') {
      return (
        <div
          key={node.path}
          className={`flex items-center justify-between group py-1 rounded cursor-pointer transition-colors ${
            activeFile === node.path 
              ? 'bg-blue-600 text-white' 
              : 'hover:bg-gray-700 text-gray-300'
          }`}
          style={{ paddingLeft: `${paddingLeft}px` }}
          onClick={() => setActiveFile(node.path)}
        >
          <div className="flex items-center flex-1 min-w-0 space-x-2">
            {getFileIcon(node.name, false)}
            <span className="text-sm truncate">{node.name}</span>
          </div>
          
          <div className="flex items-center space-x-1 transition-opacity opacity-0 group-hover:opacity-100">
            <button
              onClick={(e) => renameFile(node.path, e)}
              className="p-1 text-gray-400 transition-colors hover:text-yellow-400"
              title="Rename file"
            >
              ✏️
            </button>
            <button
              onClick={(e) => deleteFile(node.path, e)}
              className="p-1 text-gray-400 transition-colors hover:text-red-400"
              title="Delete file"
            >
              ×
            </button>
          </div>
        </div>
      );
    }

    // It's a folder
    return (
      <div key={node.path}>
        <div
          className={`flex items-center justify-between group py-1 rounded cursor-pointer transition-colors ${
            isRoot ? 'border-b border-gray-600 pb-2 mb-1' : 'hover:bg-gray-700 text-gray-300'
          }`}
          style={{ paddingLeft: `${paddingLeft}px` }}
          onClick={() => !isRoot && toggleFolder(node.path)}
        >
          <div className="flex items-center flex-1 space-x-2">
            {!isRoot && (
              <span className="text-gray-400">
                {isExpanded ? <FaChevronDown size={10} /> : <FaChevronRight size={10} />}
              </span>
            )}
            {isRoot ? (
              <FaCode className="text-blue-400" />
            ) : (
              getFileIcon(node.name, true)
            )}
            <span className={`text-sm font-medium ${isRoot ? 'text-blue-300' : ''} truncate`}>
              {node.name}
            </span>
          </div>
          
          {!isRoot && (
            <div className="flex items-center space-x-1 transition-opacity opacity-0 group-hover:opacity-100">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  startCreatingNewItem('file', node.path);
                }}
                className="p-1 text-gray-400 transition-colors hover:text-green-400"
                title="New file in folder"
              >
                📄+
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  startCreatingNewItem('folder', node.path);
                }}
                className="p-1 text-gray-400 transition-colors hover:text-blue-400"
                title="New folder"
              >
                📁+
              </button>
            </div>
          )}
        </div>
        
        {isExpanded && node.children && (
          <div>
            {node.children.sort((a, b) => {
              if (a.type !== b.type) return a.type === 'folder' ? -1 : 1;
              return a.name.localeCompare(b.name);
            }).map(child => renderFileTree(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  const fileTree = buildFileTree();

  return (
    <div className="flex flex-col w-64 bg-gray-800 border-r border-gray-700">
      {/* Header */}
      <div className="flex items-center justify-between p-3 border-b border-gray-700">
        <h3 className="text-sm font-semibold text-gray-300">EXPLORER</h3>
        <div className="flex space-x-1">
          <button 
            onClick={() => startCreatingNewItem('folder', '/')}
            className="p-1 text-xs transition-colors rounded hover:bg-gray-700"
            title="New Folder"
          >
            📁+
          </button>
          <button 
            onClick={() => startCreatingNewItem('file', '/')}
            className="p-1 text-xs transition-colors rounded hover:bg-gray-700"
            title="New File"
          >
            📄+
          </button>
        </div>
      </div>

      {/* File Tree */}
      <div className="flex-1 p-2 overflow-y-auto">
        <div className="mb-2">
          <div className="px-2 mb-1 text-xs font-medium tracking-wider text-gray-400 uppercase">
            Project Files
          </div>
          <div className="space-y-0">
            {renderFileTree(fileTree, 0, true)}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-2 text-xs text-center text-gray-500 border-t border-gray-700">
        {Object.keys(files).filter(path => files[path].type === 'file').length} files
      </div>
    </div>
  );
};

export default FileExplorer;