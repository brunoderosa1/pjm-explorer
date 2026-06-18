import React from 'react';
import BookmarkButton from './BookmarkButton';

export default function ProjectDetail({ project, onBookmarkToggle }) {
  if (!project) {
    return <p>Select a project to view details</p>;
  }

  return (
    <div>
      <h2>{project.name}</h2>
      <dl>
        <dt>State</dt>
        <dd>{project.state}</dd>
        <dt>Fuel Type</dt>
        <dd>{project.fuel_type}</dd>
        <dt>Capacity (MW)</dt>
        <dd>{project.capacity_mw}</dd>
        <dt>Status</dt>
        <dd>{project.status}</dd>
        <dt>Developer</dt>
        <dd>{project.developer}</dd>
        <dt>Bookmarked</dt>
        <dd>
          <BookmarkButton project={project} onToggle={onBookmarkToggle} />
        </dd>
      </dl>
    </div>
  );
}
