'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';

const WORD_LIST = ['全栈开发', '跨端与系统', 'AI 自动化', '嵌入式硬件'];

const NAV_ITEMS = [
  { href: '/#projects', label: '作品' },
  { href: '/#stack', label: '技术栈' },
  { href: '/#experience', label: '经历' },
  { href: '/#contact', label: '联系' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [typeText, setTypeText] = useState('');
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  // Typewriter tick
  useEffect(() => {
    // Check reduced motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCharIdx(WORD_LIST[0].length);
      return;
    }

    if (menuOpen) return;

    let timeout: ReturnType<typeof setTimeout>;

    const handleTick = () => {
      if (document.hidden) return;

      const word = WORD_LIST[wordIdx];
      if (!deleting) {
        if (charIdx < word.length) {
          timeout = setTimeout(() => setCharIdx((prev) => prev + 1), 90);
        } else {
          timeout = setTimeout(() => setDeleting(true), 1800);
        }
      } else {
        if (charIdx > 0) {
          timeout = setTimeout(() => setCharIdx((prev) => prev - 1), 50);
        } else {
          setDeleting(false);
          setWordIdx((prev) => (prev + 1) % WORD_LIST.length);
        }
      }
    };

    handleTick();

    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx, menuOpen]);

  // Sync typeText
  useEffect(() => {
    setTypeText(WORD_LIST[wordIdx].slice(0, charIdx));
  }, [charIdx, wordIdx]);

  // Close mobile menu on resize
  useEffect(() => {
    const onResize = () => setMenuOpen(false);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-2xl border-b border-white/[0.06] rounded-none"
      style={{ background: 'rgba(10, 10, 15, 0.78)' }}
    >
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
        {/* Left */}
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="font-sans text-[15px] font-semibold text-foreground no-underline tracking-tight"
          >
            Keyou Web
          </Link>
          <span className="hidden font-mono text-[12px] text-dim sm:inline-block min-w-[80px]">
            {typeText}
            <span className="inline-block w-[1px] h-[13px] bg-accent/70 ml-0.5 align-[-2px] animate-blink" />
          </span>
        </div>

        {/* Right — desktop */}
        <ul className="hidden items-center gap-7 sm:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="font-sans text-[13px] text-muted no-underline transition-colors duration-200 hover:text-foreground"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Hamburger — mobile */}
        <button
          className="flex flex-col gap-[5px] bg-transparent border-none cursor-pointer h-11 w-11 items-center justify-center -mr-3 sm:hidden"
          onClick={() => setMenuOpen((v) => !v)}
          type="button"
          aria-label={menuOpen ? '收起菜单' : '展开菜单'}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
        >
          <span
            className={`block w-5 h-[1.5px] bg-foreground transition-transform duration-200 ${
              menuOpen ? 'translate-y-[6.5px] rotate-45' : ''
            }`}
          />
          <span
            className={`block w-5 h-[1.5px] bg-foreground transition-opacity duration-200 ${
              menuOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`block w-5 h-[1.5px] bg-foreground transition-transform duration-200 ${
              menuOpen ? '-translate-y-[6.5px] -rotate-45' : ''
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-nav"
        className={`flex-col gap-0 border-t border-white/[0.06] px-6 pb-3 pt-1 sm:hidden ${
          menuOpen ? 'flex' : 'hidden'
        }`}
      >
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="font-sans text-[14px] text-muted no-underline py-3 border-b border-white/[0.04] last:border-b-0 hover:text-foreground transition-colors"
            onClick={closeMenu}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
