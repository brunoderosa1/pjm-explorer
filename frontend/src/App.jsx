import React, { useState } from 'react';
import { useProjects } from './hooks/useProjects';
import ProjectList from './components/ProjectList';
import ProjectDetail from './components/ProjectDetail';

function App() {
  const { projects, loading, error, filter, setFilter, updateProject } =
    useProjects();
  const [selectedId, setSelectedId] = useState(null);

  const selectedProject =
    projects.find((p) => p.id === selectedId) ?? null;

  const handleBookmarkToggle = (updatedProject) => {
    updateProject(updatedProject);
  };

  return (
    <div style={{ display: 'flex', gap: '2rem', padding: '1rem' }}>
      <div style={{ flex: 2 }}>
        <h1>PJM Project Explorer</h1>
        <ProjectList
          projects={projects}
          loading={loading}
          error={error}
          filter={filter}
          setFilter={setFilter}
          onSelect={(project) => setSelectedId(project.id)}
          onBookmarkToggle={handleBookmarkToggle}
        />
      </div>
      <div style={{ flex: 1 }}>
        <ProjectDetail
          project={selectedProject}
          onBookmarkToggle={handleBookmarkToggle}
        />
      </div>
    </div>
  );
}

export default App;
