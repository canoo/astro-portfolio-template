import React from 'react';
import { GrainGradient } from '@paper-design/shaders-react';
import { useWindowSize } from '../hooks/useWindowSize';

/**
 * This wrapper component makes GrainGradient fill the viewport.
 * It accepts all the same props as GrainGradient (colors, speed, etc.)
 * and passes them along.
 */
export function DynamicGrainGradient(props) {
  // 1. Get the dynamic viewport size
  const { width, height } = useWindowSize();

  // 2. Wait until the hook has provided the dimensions
  //    (This avoids a first-frame render with 'undefined')
  if (!width || !height) {
    return null;
  }

  // 3. Render the *real* component, passing all props
  //    AND overriding width/height with dynamic values.
  return (
    <GrainGradient
      {...props}       // Passes colors, colorBack, speed, etc.
      width={width}
      height={height}
    />
  );
}