import React from 'react';
import { SlidingText } from '../components/SlidingText';

export const Footer = () => {
  return (
    <footer className="Footer_wrapper">
      <div className="Footer_inner">
        <div className="Footer_top">
          <div className="Footer_contact">
            <p>Get In Touch</p>
            <a href="mailto:saishuttekar1812@gmail.com">
              <SlidingText text="saishuttekar1812@gmail.com" showArrow={true} fontSize={16} />
            </a>
          </div>

          <div />

          <div className="Footer_socials">
            <a
              href="https://www.linkedin.com/in/saish-uttekar-4a0066271/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <SlidingText text="LinkedIn" showArrow={true} fontSize={16} />
            </a>
            <a
              href="https://github.com/SaishUttekar?tab=overview&from=2026-11-01&to=2026-11-25"
              target="_blank"
              rel="noopener noreferrer"
            >
              <SlidingText text="GitHub" showArrow={true} fontSize={16} />
            </a>
            <a
              href="https://www.instagram.com/saishuttekar?knvt=MTBmcmtzYnFsOTRkbA=="
              target="_blank"
              rel="noopener noreferrer"
            >
              <SlidingText text="Instagram" showArrow={true} fontSize={16} />
            </a>
          </div>
        </div>

        <div className="Footer_bottom">
          <p>© 2025 Saish Uttekar</p>
          <p>Built with Love</p>
          <p>Maharashtra, India</p>
        </div>
      </div>
    </footer>
  );
};
