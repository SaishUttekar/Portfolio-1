import React, { useState } from 'react';
import { projects } from './ProjectsSection';
import { ProjectCard } from '../components/ProjectCard';

export const PostsSection = () => {
  const [selectedTag, setSelectedTag] = useState('All');

  const allTags = ['All', 'AI', 'Python', 'Next.js', 'React', 'TypeScript'];

  const filteredProjects =
    selectedTag === 'All'
      ? projects
      : projects.filter((p) => p.tags.includes(selectedTag));

  return (
    <div className="page_sectionWrapper" style={{ paddingTop: '100px', minHeight: '80vh' }}>
      <div className="page_container">
        <div style={{ marginBottom: '40px' }}>
          <h1 style={{ fontSize: 'var(--font-5)', fontWeight: 500, marginBottom: '20px' }}>
            # Projects
          </h1>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                style={{
                  padding: '6px 16px',
                  borderRadius: '100px',
                  fontSize: '14px',
                  border: '1px solid hsla(0,0%,100%,0.15)',
                  backgroundColor:
                    selectedTag === tag
                      ? 'var(--project-tags-background)'
                      : 'transparent',
                  color:
                    selectedTag === tag
                      ? 'var(--project-tags-font)'
                      : 'var(--color-secondary)',
                  transition: 'all 0.2s ease'
                }}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div className="projects_grid" style={{ paddingTop: '10px' }}>
          {filteredProjects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </div>
  );
};
