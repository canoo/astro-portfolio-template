import React, {useEffect, useState} from 'react';
import {Dithering} from '@paper-design/shaders-react';

const THEME_STORAGE_KEY = 'theme-preference';

const getInitialTheme = () => {
  if (typeof window === 'undefined') {
    return 'light';
  }
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  if (savedTheme) {
    return savedTheme;
  }
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  return systemPrefersDark ? 'dark' : 'light';
};

export function ThemeSwitcher() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const setLight = () => {
    setTheme('light');
    localStorage.setItem(THEME_STORAGE_KEY, 'light');
  };

  const setDark = () => {
    setTheme('dark');
    localStorage.setItem(THEME_STORAGE_KEY, 'dark');
  };

  return (
    <div className="flex items-center gap-4 pointer-events-auto">
      {/* Sun (Light Mode) Button */}
      <button
        onClick={setLight}
        aria-label="Activate light mode"
        title="Activate light mode"
        className="w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-full overflow-hidden focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-transparent focus:ring-yellow-500"
      >
        <Dithering
          width={64}
          height={64}
          colorBack="#00000000"
          colorFront="#facc15" // A nice sun yellow
          shape="sphere"
          type="4x4"
          size={1}
          speed={1}
          scale={0.7}
        />
      </button>

      {/* Moon (Dark Mode) Button */}
      <button
        onClick={setDark}
        aria-label="Activate dark mode"
        title="Activate dark mode"
        className="w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-full overflow-hidden focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-transparent focus:ring-sky-500"
      >
        <Dithering
          width={64}
          height={64}
          colorBack="#00000000"
          colorFront="#38bdf8" // A nice moon blue
          shape="sphere"
          type="4x4"
          size={1}
          speed={1}
          scale={0.7}
        />
      </button>
    </div>
  );
}