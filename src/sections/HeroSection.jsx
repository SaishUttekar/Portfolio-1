import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Download } from 'lucide-react';
import { TextEffect } from '../components/TextEffect';

const HERO_BIO_TEXT =
  "Hi! I'm Saish — I see the web as a canvas where design meets technology. I love experimenting with different elements, breaking conventional patterns, and bringing unexpected ideas together to create meaningful digital experiences.";

const bioRevealVariants = {
  container: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.032,
      },
    },
  },
  item: {
    hidden: {
      opacity: 0,
      rotateX: 90,
      y: 10,
    },
    visible: {
      opacity: 1,
      rotateX: 0,
      y: 0,
      transition: {
        duration: 0.3,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  },
};

export const HeroSection = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    if (!heroRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.page_name h1', {
        y: 60,
        opacity: 0,
        stagger: 0.15,
        duration: 1.2,
        ease: 'power3.out'
      });
      gsap.from('.hero_actions', {
        y: 22,
        opacity: 0,
        duration: 0.9,
        delay: 0.45,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero_section" ref={heroRef}>
      <div className="page_text">
        <div className="page_name">
          <h1>Saish</h1>
          <h1 className="page_lastName">Uttekar</h1>
        </div>

        <TextEffect
          as="p"
          per="word"
          delay={0.35}
          variants={bioRevealVariants}
          className="hero_bio"
          highlightWords={['Saish']}
          highlightClassName="hero_bio_highlight"
        >
          {HERO_BIO_TEXT}
        </TextEffect>

        <div className="hero_actions">
          <a
            href="/Saish_Uttekar_Resume.pdf"
            download="Saish_Uttekar_Resume.pdf"
            className="hero_resumeBtn"
            aria-label="Download Resume PDF"
          >
            <Download className="hero_resumeIcon" size={16} strokeWidth={2} />
            <span>Download Resume</span>
          </a>
        </div>
      </div>
    </section>
  );
};
