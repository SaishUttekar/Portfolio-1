import React, { useState, useEffect } from 'react';
import { InfiniteSlider } from './InfiniteSlider';
import { techStackItems } from '../data/techStack';

/**
 * Minimalist horizontal tech stack ticker positioned between Hero and Projects.
 */
export const TechStackSlider = () => {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 768 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <section className="techStack_section" aria-label="Technical Stack">
      <div className="techStack_fade">
        <InfiniteSlider
          gap={isMobile ? 28 : 46}
          speed={isMobile ? 36 : 46}
          speedOnHover={12}
          direction="horizontal"
        >
          {techStackItems.map((item) => (
            <div key={item.name} className="techStack_item">
              {item.svg && (
                <span
                  className="techStack_icon"
                  dangerouslySetInnerHTML={{ __html: item.svg }}
                />
              )}
              <span className="techStack_label">{item.name}</span>
            </div>
          ))}
        </InfiniteSlider>
      </div>
    </section>
  );
};
