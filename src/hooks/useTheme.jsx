import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('dark');
  const [meshEnabled, setMeshEnabled] = useState(true);
  const [crystalsMode, setCrystalsMode] = useState('subtle'); // 'subtle' | 'none'
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [activeTab, setActiveTab] = useState('home');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,
        meshEnabled,
        setMeshEnabled,
        crystalsMode,
        setCrystalsMode,
        soundEnabled,
        setSoundEnabled,
        activeTab,
        setActiveTab
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
