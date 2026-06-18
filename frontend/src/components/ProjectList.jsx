import React from 'react';
import BookmarkButton from './BookmarkButton';

export default function ProjectList({
  projects,
  loading,
  error,
  filter,
  setFilter,
  onSelect,
  onBookmarkToggle,
}) {
  const states = [...new Set(projects.map((p) => p.state))].sort();

  if (loading) return <p>Loading projects...</p>;
  if (error) return <p style={{ color: 'red' }}>Error: {error}</p>;

  return (
    <div>
      <label>
        Filter by state:{' '}
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="">All States</option>
          {states.map((state) => (
            <option key={state} value={state}>
              {state}
            </option>
          ))}
        </select>
      </label>

      <table style={{ width: '100%', marginTop: '1rem', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ textAlign: 'left', padding: '0.5rem' }}>Name</th>
            <th style={{ textAlign: 'left', padding: '0.5rem' }}>State</th>
            <th style={{ textAlign: 'left', padding: '0.5rem' }}>Capacity (MW)</th>
            <th style={{ textAlign: 'left', padding: '0.5rem' }}>Fuel</th>
            <th style={{ textAlign: 'left', padding: '0.5rem' }}>Status</th>
            <th style={{ textAlign: 'left', padding: '0.5rem' }}>Bookmark</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((project) => (
            <tr
              key={project.id}
              onClick={() => onSelect(project)}
              style={{ cursor: 'pointer' }}
            >
              <td style={{ padding: '0.5rem' }}>{project.name}</td>
              <td style={{ padding: '0.5rem' }}>{project.state}</td>
              <td style={{ padding: '0.5rem' }}>{project.capacity_mw}</td>
              <td style={{ padding: '0.5rem' }}>{project.fuel_type}</td>
              <td style={{ padding: '0.5rem' }}>{project.status}</td>
              <td style={{ padding: '0.5rem' }}>
                <BookmarkButton
                  project={project}
                  onToggle={onBookmarkToggle}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
