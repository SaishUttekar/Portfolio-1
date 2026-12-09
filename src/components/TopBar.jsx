import React, { useState, useEffect, useRef } from 'react';
import { useTheme } from '../hooks/useTheme';

export const TopBar = () => {
  const { soundEnabled, setSoundEnabled } = useTheme();
  const [timeStr, setTimeStr] = useState('00:00');
  const [tzAbbr, setTzAbbr] = useState('IST');
  const audioRef = useRef(null);

  // Manage ambient audio playback & browser autoplay policy
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (soundEnabled) {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // If browser autoplay policy blocks unmuted audio before user interaction,
          // play on first user interaction anywhere on the page
          const handleFirstInteraction = () => {
            if (audioRef.current && soundEnabled) {
              audioRef.current.play().catch(() => {});
            }
            window.removeEventListener('click', handleFirstInteraction);
            window.removeEventListener('scroll', handleFirstInteraction);
            window.removeEventListener('keydown', handleFirstInteraction);
            window.removeEventListener('touchstart', handleFirstInteraction);
          };
          window.addEventListener('click', handleFirstInteraction, { once: true });
          window.addEventListener('scroll', handleFirstInteraction, { once: true });
          window.addEventListener('keydown', handleFirstInteraction, { once: true });
          window.addEventListener('touchstart', handleFirstInteraction, { once: true });
        });
      }
    } else {
      audio.pause();
    }
  }, [soundEnabled]);

  // Live Clock
  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date();
        const timeFormatter = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false
        });
        setTimeStr(timeFormatter.format(now));

        const parts = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Kolkata',
          timeZoneName: 'short'
        }).formatToParts(now);
        const tzPart = parts.find((p) => p.type === 'timeZoneName');
        if (tzPart) setTzAbbr(tzPart.value);
      } catch (e) {
        setTimeStr('12:00');
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="TopBar_wrapper">
      <div className="LastLocation_wrapper">
        <p>Currently</p>
        <div className="LastLocation_badge">
          <span className="LastLocation_dot" />
          <span>Maharashtra, India</span>
        </div>
      </div>

      <div className="TopBar_right">
        {/* Hidden Ambient Audio Element */}
        <audio
          ref={audioRef}
          loop
          playsInline
          preload="auto"
        >
          <source src="/assets/audio/ambient.mp3" type="audio/mpeg" />
        </audio>

        {/* Ambient Sound Toggle Button */}
        <button
          className={`SoundToggle_btn ${soundEnabled ? 'playing' : 'muted'}`}
          onClick={() => setSoundEnabled(!soundEnabled)}
          title={soundEnabled ? 'Mute Ambient Sound' : 'Play Ambient Sound'}
          aria-label={soundEnabled ? 'Mute Ambient Sound' : 'Play Ambient Sound'}
        >
          <div className="SoundBars">
            <span className="bar bar-1" />
            <span className="bar bar-2" />
            <span className="bar bar-3" />
            <span className="bar bar-4" />
          </div>
          <span>{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
        </button>

        <div className="Clock_wrapper">
          <svg
            stroke="currentColor"
            fill="currentColor"
            strokeWidth="0"
            viewBox="0 0 16 16"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71V3.5z" />
            <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16zm7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0z" />
          </svg>
          <p>
            {timeStr} <span>({tzAbbr})</span>
          </p>
        </div>
      </div>
    </header>
  );
};
