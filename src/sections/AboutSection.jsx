import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export const AboutSection = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.about_heading h1', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      });
      gsap.from('.about_text p', {
        y: 25,
        opacity: 0,
        stagger: 0.15,
        duration: 0.9,
        delay: 0.2,
        ease: 'power3.out'
      });
      gsap.from('.experience_item', {
        y: 20,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        delay: 0.4,
        ease: 'power3.out'
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const experiences = [
    {
      company: 'KPIT Technologies Limited',
      role: 'Data Analyst Intern (Operations)',
      period: 'Nov 2025 – Apr 2026'
    },
    {
      company: 'Ioncure Tech Pvt Ltd',
      role: 'AI Engineer Volunteer',
      period: 'Oct 2025 – Dec 2025'
    }
  ];

  return (
    <div className="about_container" ref={containerRef}>
      <div className="about_grid">
        {/* Left Top: Heading & Introduction */}
        <div className="about_intro">
          <div className="about_heading">
            <h1>Hello , I’m Saish.</h1>
          </div>

          <div className="about_text">
            <p>
              A creative Software Engineer with strong design instincts and a love
              for coding! I love designing and building things that are both
              beautiful and functional. Some of my current favorite tools are
              Next.js, Three.js, and Socket.io.
            </p>
            <p>
              I'm currently exploring new opportunities in Data Science, Analytics, and AI while constantly building side projects and experimenting with new ideas. Follow me on my socials to see what I'm up to.
            </p>
          </div>
        </div>

        {/* Right Column (Desktop) / Middle (Mobile): Balanced Negative Space for Full-Viewport Lanyard */}
        <div className="about_lanyardCol" aria-hidden="true">
          <p className="about_lanyardHint">Drag card freely across screen · Click to flip</p>
        </div>

        {/* Left Bottom: Experience & Closing Note */}
        <div className="about_experienceBlock">
          <div className="experience_section">
            <h2 style={{ fontSize: '24px', fontWeight: 500, marginBottom: '16px' }}>
              Experience
            </h2>
            <div className="experience_list">
              {experiences.map((exp, i) => (
                <div key={i} className="experience_item">
                  <div>
                    <span className="experience_company">{exp.company}</span>
                    <div className="experience_role">{exp.role}</div>
                  </div>
                  <div className="experience_dates">{exp.period}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="about_text" style={{ fontStyle: 'italic', opacity: 0.85, marginTop: '36px' }}>
            <p>When I’m not coding, I’m probably out exploring places and touching grass.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
