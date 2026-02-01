
import React from 'react';

type Page = 'home' | 'about' | 'contact';
type Theme = 'light' | 'dark';

interface OverlayProps {
  page: Page;
  setPage: (page: Page) => void;
  theme: Theme;
}

const Overlay: React.FC<OverlayProps> = ({ page, setPage, theme }) => {
  const textColors = {
    light: {
      link: 'text-slate-600',
      linkHover: 'hover:text-slate-900',
      title: 'text-slate-800',
      subtle: 'text-slate-500'
    },
    dark: {
      link: 'text-slate-400',
      linkHover: 'hover:text-slate-100',
      title: 'text-slate-200',
      subtle: 'text-slate-500'
    }
  };

  const currentColors = textColors[theme];

  return (
    <div className="fixed inset-0 z-10 pointer-events-none flex flex-col justify-between p-8 md:p-12 font-mono">
      <header className="flex justify-between items-center w-full pointer-events-auto">
        <div className="flex-1">
           {page !== 'home' && (
             <a
              href="#"
              onClick={(e) => { e.preventDefault(); setPage('home'); }}
              className={`text-[10px] md:text-xs uppercase tracking-widest ${currentColors.link} ${currentColors.linkHover} transition-colors duration-300`}
            >
              Back to Home
            </a>
           )}
        </div>
        
        <div className="flex-1 text-center">
          <a href="#" onClick={(e) => { e.preventDefault(); setPage('home'); }} className="cursor-pointer">
            <h1 className={`text-sm md:text-xl font-light tracking-[0.4em] ${currentColors.title} whitespace-nowrap`}>
              LANDET LABS
            </h1>
          </a>
        </div>

        <nav className={`flex-1 flex justify-end gap-8 text-[10px] md:text-xs uppercase tracking-widest ${currentColors.link} font-light`}>
          <a 
            href="#"
            onClick={(e) => { e.preventDefault(); setPage('about'); }}
            className={`${currentColors.linkHover} transition-colors duration-300`}
          >
            About
          </a>
          <a 
            href="#"
            onClick={(e) => { e.preventDefault(); setPage('contact'); }}
            className={`${currentColors.linkHover} transition-colors duration-300`}
          >
            Contact
          </a>
        </nav>
      </header>

      {page === 'home' && (
        <div className="flex justify-between items-end w-full">
          <div className={`text-[10px] uppercase tracking-[0.2em] ${currentColors.subtle}`}>
            60.01° 14.6 N, 6.30° 58.4 E
          </div>
          <div className={`text-[10px] uppercase tracking-[0.2em] ${currentColors.subtle} text-right`}>
            Scroll to explore <br />
            <span className="opacity-50">Forest to Bay / 01</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Overlay;