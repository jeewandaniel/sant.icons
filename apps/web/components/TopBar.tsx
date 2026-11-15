"use client";

import { forwardRef } from "react";
import { ThemeToggle } from "./ThemeToggle";

interface TopBarProps {
  total: number;
  libraryCount: number;
  searchValue: string;
  onSearchChange: (v: string) => void;
}

export const TopBar = forwardRef<HTMLInputElement, TopBarProps>(function TopBar(
  { total, libraryCount, searchValue, onSearchChange },
  searchRef,
) {
  return (
    <header className="flex items-center gap-5 border-b border-border-subtle px-7 py-3">
      {/* Logo — wordmark */}
      <a href="/" className="flex items-center gap-2 shrink-0 font-mono font-bold text-[15px] tracking-tight">
        <svg width="20" height="23" viewBox="0 0 1932.336266 2207.201893" fill="currentColor" aria-hidden className="shrink-0 text-text-primary">
          <g transform="translate(0.411469,2207.035227) scale(0.100000,-0.100000)">
            <path d="M4632 19231 l-4594 -2840 -19 -13 -19 -13 355 -459 355 -460 0 -4765 0 -4766 -357 -357 -357 -357 4 -4 5 -4 4609 -2596 4609 -2597 4 3 3 4 -2 11032 -3 11031 -4593 -2839z" />
            <path d="M9840 11034 l0 -11036 9 4 9 3 4731 2510 4730 2510 -2 5800 -2 5799 -4734 2723 -4734 2723 -3 0 -4 0 0 -11036z" />
          </g>
        </svg>
        <span className="text-accent">icons</span>
      </a>

      {/* Search — capped width so it doesn't eat the whole row, and the
          row keeps its centre of gravity around the logo + nav. */}
      <div className="flex-1 flex justify-center min-w-0">
        <div className="flex w-full max-w-[420px] items-center gap-2.5 bg-bg-surface focus-within:bg-bg-hover hover:bg-bg-hover rounded-md px-3 py-1.5 transition-colors min-w-0">
          <SearchGlyph />
          <input
            ref={searchRef}
            type="text"
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={`Search ${total.toLocaleString()} icons…`}
            className="flex-1 bg-transparent border-0 text-[13.5px] placeholder:text-text-muted text-text-primary min-w-0"
            style={{ caretColor: "var(--color-accent)" }}
            autoFocus
            spellCheck={false}
            autoCorrect="off"
            autoCapitalize="off"
          />
          <kbd className="hidden sm:inline-block border border-border-subtle text-text-faint text-[10.5px] px-1.5 py-0.5 rounded font-mono leading-none">
            /
          </kbd>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex items-center gap-1 text-[13px] text-text-secondary shrink-0">
        <ThemeToggle />
        <a className="px-2.5 py-1.5 rounded-md hover:text-text-primary hover:bg-bg-hover transition-colors" href="/docs">
          Docs
        </a>
        <a
          className="px-2.5 py-1.5 rounded-md hover:text-text-primary hover:bg-bg-hover transition-colors"
          href="https://www.npmjs.com/package/@santicons/cli"
          target="_blank"
          rel="noreferrer"
        >
          CLI
        </a>
        <a
          className="px-2.5 py-1.5 rounded-md hover:text-text-primary hover:bg-bg-hover transition-colors"
          href="https://github.com/jeewandaniel/sant.icons"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>
        <a
          className="ml-1 px-2.5 py-1.5 rounded-md text-accent border border-border-accent bg-bg-accent hover:bg-bg-hover transition-colors text-[12px] font-medium tracking-wide"
          href="https://www.npmjs.com/package/@santicons/mcp"
          target="_blank"
          rel="noreferrer"
        >
          MCP
        </a>
      </nav>
    </header>
  );
});

function SearchGlyph() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-text-muted shrink-0"
      aria-hidden
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}
