import { TechIcon } from './TechIcon';

const technologies = [
  { name: 'Astro', url: 'https://astro.build' },
  { name: 'React', url: 'https://react.dev' },
  { name: 'TypeScript', url: 'https://www.typescriptlang.org' },
  { name: 'Tailwind CSS', url: 'https://tailwindcss.com' },
  { name: 'Node.js', url: 'https://nodejs.org' },
  { name: 'Vite', url: 'https://vitejs.dev' },
  { name: 'GitHub', url: 'https://github.com' },
  { name: 'Cloudflare', url: 'https://www.cloudflare.com' },
  { name: 'C++', url: 'https://isocpp.org' },
  { name: 'C#', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/' },
  { name: 'Vitest', url: 'https://vitest.dev' },
];

export function TechScroller() {
  return (
    <div className="w-full overflow-hidden py-8">
      <div className="flex animate-scroll gap-12">
        {[...technologies, ...technologies].map((tech, index) => (
          <a
            key={index}
            href={tech.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 transition-all hover:scale-110"
            title={tech.name}
          >
            <TechIcon tech={tech.name} size="w-full h-full" />
          </a>
        ))}
      </div>
    </div>
  );
}
