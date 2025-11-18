import { useState, useEffect } from 'react';
import { Dithering } from '@paper-design/shaders-react';

export function MenuButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    setTheme(currentTheme);

    const observer = new MutationObserver(() => {
      const newTheme = document.documentElement.getAttribute('data-theme') || 'light';
      setTheme(newTheme);
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    return () => observer.disconnect();
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      <button
        onClick={toggleMenu}
        aria-label="Toggle menu"
        aria-expanded={isOpen}
        className="w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-full overflow-hidden focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-transparent focus:ring-slate-500"
      >
        <Dithering
          width={64}
          height={64}
          colorBack="#00000000"
          colorFront={theme === 'dark' ? '#f8fafc' : '#0f172a'}
          shape="sphere"
          type="4x4"
          size={1}
          speed={1}
          scale={0.7}
        />
      </button>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/10 backdrop-blur-sm z-[9998] transition-opacity duration-300"
          onClick={toggleMenu}
        />
      )}

      {/* Menu Panel - slides down from top */}
      <div
        className={`fixed top-0 left-0 right-0 bg-slate-100 dark:bg-slate-800 backdrop-blur-3xl border-b-2 border-slate-300 dark:border-slate-600 shadow-2xl transition-all duration-500 ease-in-out z-[10000] ${
          isOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
        }`}
        style={{ paddingTop: '4rem' }}
      >
        <div className="container mx-auto px-6 py-6">
          <div className="flex justify-end mb-4">
            <button
              onClick={toggleMenu}
              className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              aria-label="Close menu"
            >
              <svg className="w-6 h-6 text-slate-900 dark:text-slate-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <nav className="flex flex-col gap-3">
            <a href="/" className="text-2xl font-medium text-slate-900 dark:text-slate-100 hover:text-slate-700 dark:hover:text-slate-300 transition-colors py-2">
              Home
            </a>
            <a href="/about" className="text-2xl font-medium text-slate-900 dark:text-slate-100 hover:text-slate-700 dark:hover:text-slate-300 transition-colors py-2">
              About
            </a>
            <a href="/projects" className="text-2xl font-medium text-slate-900 dark:text-slate-100 hover:text-slate-700 dark:hover:text-slate-300 transition-colors py-2">
              Projects
            </a>
            <a href="/contact" className="text-2xl font-medium text-slate-900 dark:text-slate-100 hover:text-slate-700 dark:hover:text-slate-300 transition-colors py-2">
              Contact
            </a>
          </nav>
        </div>
      </div>
    </>
  );
}
