# Astro Portfolio Template

A modern, customizable portfolio template built with Astro 5, React 19, and Tailwind CSS v4.

## 🎨 Three Variants Available

This template comes in three distinct styles to match your professional identity:

### 1. **Developer** (main branch)
- Clean, minimal design
- Tech-focused with development tools
- Perfect for software engineers and full-stack developers
- Color scheme: Neutral grays with subtle accents

### 2. **Designer** (designer-variant branch)
- Purple/pink gradient aesthetic
- UI/UX and design tool icons (Figma, Adobe XD, Sketch, etc.)
- Ideal for UI/UX designers and creative professionals
- Color scheme: Purple (#2d1b3d) to pink gradients

### 3. **Agency** (agency-variant branch)
- Blue/cyan professional theme
- Enterprise and full-stack focus
- Great for development agencies and consultancies
- Color scheme: Blue (#0c1e2e) to cyan gradients

## ✨ Features

- **Astro 5** + **React 19** + **Tailwind CSS v4**
- Animated components with typewriter effects
- Glass-effect header with paper-design shaders
- Auto-scrolling tech icons
- Project cards with Gumroad integration
- Theme switching (light/dark mode)
- Fully responsive design
- TypeScript support
- Vitest testing setup

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/canoo/astro-portfolio-template.git

# Choose your variant (optional)
git checkout designer-variant  # or agency-variant

# Install dependencies
npm ci

# Start development server
npm run dev

# Build for production
npm run build
```

## 📦 What's Inside

- **Astro-first layout structure**: `RootLayout.astro` for head/meta and `MainLayout.astro` for site chrome
- **Animated components**: Typewriter effects, scrolling tech icons, smooth transitions
- **Glass-effect header**: Fixed navigation with backdrop blur
- **Project showcase**: Cards with image galleries and Gumroad integration
- **Code display**: Syntax-highlighted code boxes with copy functionality
- **Theme system**: Persistent light/dark mode with SSR support
- **Social links**: Footer with customizable social media icons

## 🛠️ Customization

### Update Your Information

1. **Projects** (`src/lib/projects.ts`): Add your projects with images, descriptions, and tech stacks
2. **Tech Icons** (`src/lib/techIcons.ts`): Customize the technologies you want to display
3. **About Page** (`src/pages/about.astro`): Update the code snippet with your information
4. **Colors** (`src/styles/global.css`): Adjust the color scheme to match your brand

### Add Your Assets

- Replace logo: `src/assets/codelogiicLogo.svg`
- Replace favicon: `src/assets/codelogiicLogo.ico`
- Add project images: `public/images/`

## 📝 Development

- Node 20 LTS recommended
- Install: `npm ci`
- Dev: `npm run dev`
- Build: `npm run build`
- Preview: `npm run preview`
- Test: `npm test`

## 🎯 Perfect For

- Freelance developers and designers
- Development agencies
- UI/UX professionals
- Full-stack engineers
- Creative technologists

## 📄 License

MIT License - feel free to use this template for your portfolio!

---

Built with ❤️ using Astro, React, and Tailwind CSS
