import { useState, useEffect } from 'react';
import copy from 'copy-to-clipboard';

interface CodeBoxProps {
  code: string;
  lang?: string;
}

export function CodeBox({ code, lang = 'typescript' }: CodeBoxProps) {
  const [displayedCode, setDisplayedCode] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < code.length) {
        setDisplayedCode(code.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 20);
    return () => clearInterval(interval);
  }, [code]);

  const handleCopy = () => {
    copy(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="code-window w-full max-w-4xl rounded-lg shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900">
      <div className="window-header relative flex items-center px-3 sm:px-6 py-2 sm:py-3 border-b border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800">
        <div className="dots flex gap-1.5 sm:gap-2">
          <span className="dot w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-500"></span>
          <span className="dot w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-500"></span>
          <span className="dot w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-500"></span>
        </div>
        <div className="title absolute inset-x-0 text-center text-xs text-zinc-500 dark:text-zinc-400 font-mono">
          about-me.ts
        </div>
        <button
          onClick={handleCopy}
          className="ml-auto relative z-10 p-2 rounded hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          aria-label="Copy code"
        >
          {copied ? (
            <svg className="w-4 h-4 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            <svg className="w-4 h-4 text-slate-600 dark:text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          )}
        </button>
      </div>
      <div className="code-content p-3 sm:p-4 md:p-6 overflow-x-auto text-sm sm:text-base">
        <pre className="font-mono text-slate-900 dark:text-slate-300">
          <code>{displayedCode}</code>
        </pre>
      </div>
    </div>
  );
}
