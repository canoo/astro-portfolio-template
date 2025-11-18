import withMT from "@material-tailwind/react/utils/withMT";
import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default withMT({
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  // This theme object is required by withMT
  theme: { 
    extend: {}, 
  }, 
  plugins: [
    typography,
  ],
});