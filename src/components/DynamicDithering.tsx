import React from 'react';
import { Dithering } from '@paper-design/shaders-react';
import { useWindowSize } from '../hooks/useWindowSize';

/**
 * This wrapper component makes Dithering fill the viewport.
 * It accepts all the same props as Dithering and passes them along.
 */
export function DynamicDithering(props) {
  const { width, height } = useWindowSize();

  if (!width || !height) {
    return null;
  }

  return (
    <Dithering
      {...props}
      width={width}
      height={height}
    />
  );
}