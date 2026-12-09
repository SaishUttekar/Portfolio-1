import React, { useRef, useEffect, useState } from 'react';
import { useTheme } from '../hooks/useTheme';

export const Navigation = () => {
  const { activeTab, setActiveTab } = useTheme();
  const navContainerRef = useRef(null);
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });

  const tabs = [
    { id: 'home', label: 'Home' },
    { id: 'posts', label: 'Posts' },
    { id: 'about', label: 'About' }
  ];

  useEffect(() => {
    if (!navContainerRef.current) return;
    const activeEl = navContainerRef.current.querySelector(`[data-tab="${activeTab}"]`);
    if (activeEl) {
      setIndicatorStyle({
        left: activeEl.offsetLeft,
        width: activeEl.offsetWidth
      });
    }
  }, [activeTab]);

  return (
    <nav className="Nav_outer" aria-label="Main Navigation">
      <div className="Nav_itemsContainer" ref={navContainerRef}>
        <div
          className="Nav_background"
          style={{
            transform: `translateX(${indicatorStyle.left}px)`,
            width: `${indicatorStyle.width}px`
          }}
        />

        {tabs.map((tab) => (
          <button
            key={tab.id}
            data-tab={tab.id}
            className={`Item_item ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => {
              setActiveTab(tab.id);
              if (tab.id === 'home') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </nav>
  );
};
