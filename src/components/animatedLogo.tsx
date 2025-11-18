import React, { useState, useEffect } from 'react';
// 1. Import LiquidMetal and React hooks
import { LiquidMetal } from '@paper-design/shaders-react';
// 2. Import the SVG file as a raw string.
//    Make sure the path is correct relative to this component.
import svgStringContent from '../assets/codelogiicLogoSmall.svg?raw';

/**
 * Renders the LiquidMetal component and dynamically switches props
 * based on the <html> data-theme attribute.
 */
export function AnimatedLogo() {
  // 4. Create state to hold the current theme
  const [theme, setTheme] = useState('light'); // Default to light

  // 5. Construct the data URI
  const svgDataUri = `data:image/svg+xml;utf8,${encodeURIComponent(svgStringContent)}`;

  // 6. Add an effect to listen for theme changes
  useEffect(() => {
    // Helper function to update state
    const checkTheme = () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
      setTheme(currentTheme);
    };

    // 1. Check theme when component mounts
    checkTheme();

    // 2. Create an observer to watch for attribute changes on <html>
    const observer = new MutationObserver((mutations) => {
      for (let mutation of mutations) {
        if (mutation.type === 'attributes' && mutation.attributeName === 'data-theme') {
          checkTheme();
        }
      }
    });

    // 3. Start observing
    observer.observe(document.documentElement, { attributes: true });

    // 4. Cleanup on unmount
    return () => observer.disconnect();
  }, []); // Empty array ensures this runs only on mount

  const isDark = theme === 'dark';

  // 7. Define your prop variants
  const lightProps = {
    colorBack: "#00000000",
    colorTint: "#FFFFFF",
    shape: "diamond",
    repetition: 2,
    softness: 0.1,
    shiftRed: 0.3,
    shiftBlue: 0.3,
    distortion: 0.07,
    contour: 0.4,
    angle: 70,
  };

  const darkProps = {
    colorBack: "#00000000",
    colorTint: "#2C5D72",
    shape: "circle",
    repetition: 6,
    softness: 0.8,
    shiftRed: 1,
    shiftBlue: -1,
    distortion: 0.4,
    contour: 0.4,
    angle: 0,
  };

  return (
    <div
      className="relative w-10 h-10" // This controls the logo's final display size
    >
      <LiquidMetal
        // Common props
        width={64}
        height={64}
        image={svgDataUri}
        speed={1}
        scale={1}
        fit="contain"
        className="absolute inset-0 w-full h-full"
        shape="circle"
        // Dynamic props
        {...(isDark ? darkProps : lightProps)}
      />
    </div>
  );
}