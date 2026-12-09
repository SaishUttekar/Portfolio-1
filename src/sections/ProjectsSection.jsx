import React, { useEffect, useRef } from 'react';
import { ProjectCard } from '../components/ProjectCard';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const projects = [
  {
    id: 'aquamitra',
    title: 'AquaMitra',
    description:
      'An AI-powered groundwater intelligence and multi-lingual RAG chatbot integrated with INGRES data, built with React, TypeScript, Python, and DuckDB.',
    videoSrc: '/assets/videos/aquamitra-main-video.mp4',
    link: 'https://github.com/SaishUttekar/Aquamitra',
    tags: ['AI', 'Python', 'React', 'TypeScript']
  },
  {
    id: 'sentinel',
    title: 'Sentinel',
    description:
      'An AI-powered cybersecurity analysis and reverse engineering platform across web, binary, source code, API, and network intelligence, built with Next.js and FastAPI.',
    videoSrc: '/assets/videos/sentinel-main-video.mp4',
    link: 'https://github.com/SaishUttekar/Sentinel',
    tags: ['AI', 'Next.js', 'Python', 'TypeScript']
  }
];

export const ProjectsSection = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const cards = containerRef.current.querySelectorAll('.PostPreview_container');
    const ctx = gsap.context(() => {
      cards.forEach((card) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none none'
          },
          y: 40,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out'
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="page_projectWrapper" ref={containerRef}>
      <div className="projects_grid">
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </div>
  );
};
