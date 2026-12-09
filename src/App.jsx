import React from 'react';
import { ThemeProvider, useTheme } from './hooks/useTheme';
import { useLenis } from './hooks/useLenis';
import { Cursor } from './components/Cursor';
import { Navigation } from './components/Navigation';
import { TopBar } from './components/TopBar';
import { HeroSection } from './sections/HeroSection';
import { TechStackSlider } from './components/TechStackSlider';
import { ProjectsSection } from './sections/ProjectsSection';
import { AboutSection } from './sections/AboutSection';
import { AboutLanyard } from './components/AboutLanyard';
import { PostsSection } from './sections/PostsSection';
import { Footer } from './sections/Footer';
import { ThreeScene } from './three/ThreeScene';

const PortfolioContent = () => {
  useLenis();
  const { activeTab } = useTheme();

  return (
    <>
      <Navigation />
      <ThreeScene />

      {activeTab === 'about' && <AboutLanyard />}

      <div className="page_wrapper">
        <div className="page_sectionWrapper">
          <div className="page_container">
            <div className="page_inner">
              <TopBar />

              {activeTab === 'home' && (
                <>
                  <HeroSection />
                  <TechStackSlider />
                  <ProjectsSection />
                </>
              )}

              {activeTab === 'posts' && <PostsSection />}

              {activeTab === 'about' && <AboutSection />}
            </div>
          </div>
        </div>

        <Footer />
      </div>

      {/* Rendered at the end of root to guarantee top stacking order over project tabs & cards */}
      <Cursor />
    </>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <PortfolioContent />
    </ThemeProvider>
  );
}
