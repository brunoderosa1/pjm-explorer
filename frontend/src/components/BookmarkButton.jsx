import React, { useState } from 'react';

export default function BookmarkButton({ project, onToggle }) {
  const [toggling, setToggling] = useState(false);

  const handleClick = async (e) => {
    e.stopPropagation();
    if (toggling) return;
    setToggling(true);
    try {
      const res = await fetch(`/api/projects/${project.id}/bookmark`, {
        method: 'POST',
      });
      if (!res.ok) throw new Error('Failed to toggle bookmark');
      const data = await res.json();
      onToggle({ ...project, bookmarked: data.bookmarked });
    } catch (err) {
      console.error(err);
    } finally {
      setToggling(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={toggling}
      aria-label={project.bookmarked ? 'Remove bookmark' : 'Add bookmark'}
      style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem' }}
    >
      {project.bookmarked ? '★' : '☆'}
    </button>
  );
}
