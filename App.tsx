
import React, { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { ScrollControls, Scroll } from '@react-three/drei';
import Scene from './components/Scene';
import Overlay from './components/Overlay';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';

type Page = 'home' | 'about' | 'contact';
type Theme = 'light' | 'dark';

const themeColors = {
  light: { bg: '#f0f0f0' },
  dark: { bg: '#111827' },
};

const App: React.FC = () => {
  const [page, setPage] = useState<Page>('home');
  const [theme, setTheme] = useState<Theme>(
    window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      setTheme(e.matches ? 'dark' : 'light');
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return (
    <div className="relative w-full h-screen" style={{ backgroundColor: themeColors[theme].bg }}>
      <Overlay page={page} setPage={setPage} theme={theme} />

      {page === 'home' && (
        <Canvas
          camera={{ position: [0, 5, 20], fov: 35 }}
          gl={{ antialias: true, alpha: true }}
          dpr={[1, 2]}
        >
          <color attach="background" args={[themeColors[theme].bg]} />
          
          <Suspense fallback={null}>
            <ScrollControls pages={8} damping={0.3} distance={1}>
              <Scene theme={theme} />
              <Scroll html>
                 <div style={{ height: '800vh' }} />
              </Scroll>
            </ScrollControls>
          </Suspense>
        </Canvas>
      )}

      {page === 'about' && <AboutPage />}
      {page === 'contact' && <ContactPage />}
    </div>
  );
};

export default App;