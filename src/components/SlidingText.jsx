import React from 'react';

export const SlidingText = ({ text, showArrow = false, fontSize = 16, className = '' }) => {
  const letters = text.split('');

  return (
    <div className={`SlidingText_wrapper ${className}`} style={{ fontSize: `${fontSize}px` }}>
      <span className="sr-only" style={{ position: 'absolute', width: 1, height: 1, padding: 0, margin: -1, overflow: 'hidden', clip: 'rect(0,0,0,0)', border: 0 }}>
        {text}
      </span>
      {letters.map((char, index) => (
        <span
          key={index}
          className="SlidingText_letter"
          data-letter={char}
          style={{
            transitionDelay: `${index * 15}ms`,
            width: char === ' ' ? '6px' : 'auto'
          }}
        >
          {char}
          <span aria-hidden="true">{char}</span>
        </span>
      ))}
      {showArrow && (
        <span className="SlidingText_link" style={{ display: 'inline-flex', alignItems: 'center' }}>
          <svg
            stroke="currentColor"
            fill="none"
            strokeWidth="0"
            viewBox="0 0 15 15"
            style={{ width: '15px', height: '15px' }}
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M3.64645 11.3536C3.45118 11.1583 3.45118 10.8417 3.64645 10.6465L10.2929 4L6 4C5.72386 4 5.5 3.77614 5.5 3.5C5.5 3.22386 5.72386 3 6 3L11.5 3C11.6326 3 11.7598 3.05268 11.8536 3.14645C11.9473 3.24022 12 3.36739 12 3.5L12 9.00001C12 9.27615 11.7761 9.50001 11.5 9.50001C11.2239 9.50001 11 9.27615 11 9.00001V4.70711L4.35355 11.3536C4.15829 11.5488 3.84171 11.5488 3.64645 11.3536Z"
              fill="currentColor"
            />
          </svg>
        </span>
      )}
    </div>
  );
};
