import React from 'react';
import { SlidingText } from './SlidingText';

/**
 * Shared project preview card rendered across Home and Posts sections.
 */
export const ProjectCard = ({ project }) => {
  const { title, description, videoSrc, link } = project;

  return (
    <article className="PostPreview_container">
      <div className="PostPreview_videoWrapper">
        <video
          src={videoSrc}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
        />
        <div className="VideoOverlay_overlay" />
        <div className="lightBorder_wrapper" />
      </div>

      <div className="PostPreview_inner">
        <div>
          <h2>{title}</h2>
          <p className="PostPreview_description">{description}</p>
        </div>

        <a
          href={link}
          target={link.startsWith('http') ? '_blank' : '_self'}
          rel="noopener noreferrer"
          className="PostPreview_link"
        >
          <SlidingText text="Continue Reading" showArrow={true} fontSize={16} />
        </a>
      </div>
    </article>
  );
};
