'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { siteConfig } from '@/lib/config';

// Home icon component
function HomeIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
  );
}

// Search icon component
function SearchIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  );
}

// Category color mapping for WSJ-style colored underlines
const categoryColors: Record<string, string> = {
  '/learn': '#0066cc',
  '/opportunities': '#0d7a3e',
  '/policies': '#c65d00',
  '/insights': '#5a4a9e',
  '/views': '#c41e3a',
  '/videos': '#1a1a1a',
};

interface HeaderProps {
  onSearchClick?: () => void;
  onSubscribeClick?: () => void;
}

export default function Header({ onSearchClick, onSubscribeClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [currentDate, setCurrentDate] = useState('');
  const pathname = usePathname();

  // Check if a nav item is active (current page or child page)
  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  useEffect(() => {
    setCurrentDate(new Date().toLocaleDateString('en-IN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }));

    const handleScroll = () => {
      setScrolled(window.scrollY > 140);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchClick = () => {
    if (onSearchClick) {
      onSearchClick();
    }
  };

  const handleSubscribeClick = () => {
    if (onSubscribeClick) {
      onSubscribeClick();
    }
  };

  return (
    <>
      {/* Main Header - Always visible */}
      <header className="bg-white">
        {/* Black Authority Strip - Better contrast */}
        <div className="bg-[#111]">
          <div className="container flex items-center justify-between h-9 text-[12px]">
            {/* Left side - Date */}
            <div className="flex items-center">
              <span className="text-[#e0e0e0] font-medium tracking-wide">{currentDate}</span>
            </div>

            {/* Right side - Links - Improved contrast */}
            <div className="flex items-center gap-5">
              <a
                href={siteConfig.tradoi.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:flex items-center gap-1.5 text-[#e0e0e0] hover:text-white transition-colors duration-150 font-semibold tracking-wide"
              >
                Tradoi Marketplace
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
              <div className="hidden md:block w-px h-4 bg-[#555]" />
              <a
                href={siteConfig.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[#e0e0e0] hover:text-[#ff6666] transition-colors duration-150 font-semibold"
              >
                <svg className="w-5 h-5" fill="#ff0000" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
                <span className="hidden sm:inline text-[11px] uppercase tracking-wider font-semibold">YouTube</span>
              </a>
            </div>
          </div>
        </div>

        {/* WSJ-Style Masthead - Bold, Authoritative, Centered */}
        <div className="py-5 md:py-6 border-b border-[#1a1a1a]">
          <div className="container text-center">
            <Link href="/" className="inline-block group">
              {/* Main Masthead - WSJ-inspired bold condensed style */}
              <h1 className="masthead-title text-[32px] md:text-[44px] lg:text-[52px] tracking-[-0.04em] text-[#111] leading-[0.9]">
                TRADE IN BHARAT
              </h1>
              {/* Decorative line + Tagline */}
              <div className="mt-2 md:mt-3 flex items-center justify-center gap-4">
                <div className="h-[2px] w-12 md:w-16 bg-[#c41e3a]" />
                <p className="text-[9px] md:text-[10px] tracking-[0.2em] text-[#666] uppercase font-semibold">
                  Business & Trade Knowledge
                </p>
                <div className="h-[2px] w-12 md:w-16 bg-[#c41e3a]" />
              </div>
            </Link>
          </div>
        </div>

        {/* Main Navigation Bar - WSJ Style */}
        <nav className="border-b-[3px] border-[#111] bg-white">
          <div className="container">
            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="flex items-center justify-center h-[46px]">
                {/* Home Icon */}
                <Link
                  href="/"
                  className="flex items-center justify-center w-10 h-10 text-[#444] hover:text-[#111] transition-colors duration-150"
                  aria-label="Home"
                >
                  <HomeIcon className="w-[18px] h-[18px]" />
                </Link>

                {/* Divider */}
                <div className="w-px h-5 bg-[#ddd] mx-2" />

                {/* Category Navigation with WSJ-style colored underlines */}
                {siteConfig.mainNav.map((item) => {
                  const accentColor = categoryColors[item.href] || '#c41e3a';
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`nav-link relative h-[46px] flex items-center px-4 text-[11px] font-bold tracking-[0.08em] transition-colors duration-150 uppercase ${active ? 'text-[#000]' : 'text-[#222] hover:text-[#000]'
                        }`}
                      style={{ '--accent-color': accentColor } as React.CSSProperties}
                      aria-current={active ? 'page' : undefined}
                    >
                      {item.title}
                      {/* Colored underline - always visible when active, hover for others */}
                      <span
                        className={`absolute bottom-0 left-2 right-2 h-[3px] transition-transform duration-200 origin-left ${active ? 'scale-x-100' : 'scale-x-0 hover-underline'
                          }`}
                        style={{ backgroundColor: accentColor }}
                      />
                    </Link>
                  );
                })}

                {/* Divider */}
                <div className="w-px h-5 bg-[#ddd] mx-2" />

                {/* Search Button */}
                <button
                  onClick={handleSearchClick}
                  className="flex items-center gap-1.5 px-3 py-2 text-[11px] font-bold tracking-[0.04em] text-[#444] hover:text-[#111] transition-colors duration-150 uppercase"
                  aria-label="Search"
                >
                  <SearchIcon className="w-4 h-4" />
                  <span>Search</span>
                </button>

                {/* Subscribe Button - Vibrant Blue */}
                <button
                  onClick={handleSubscribeClick}
                  className="ml-3 px-6 py-2.5 bg-[#0066FF] text-white text-[10px] font-bold tracking-[0.1em] hover:bg-[#0055DB] hover:-translate-y-0.5 hover:shadow-md transition-all duration-150 uppercase rounded"
                >
                  Subscribe
                </button>
              </div>
            </div>

            {/* Mobile Navigation */}
            <div className="md:hidden flex items-center justify-between h-[50px]">
              {/* Left: Menu toggle - Cleaner without text */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 -ml-2 text-[#222] hover:text-[#000] transition-colors duration-150"
                aria-label="Toggle menu"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {mobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>

              {/* Center: Compact masthead */}
              <Link href="/" className="masthead-title-compact text-[18px] tracking-[-0.03em] text-[#111]">
                TRADE IN BHARAT
              </Link>

              {/* Right: Search + Subscribe */}
              <div className="flex items-center gap-1">
                <button
                  onClick={handleSearchClick}
                  className="p-2 text-[#444] hover:text-[#111] transition-colors duration-150"
                  aria-label="Search"
                >
                  <SearchIcon className="w-5 h-5" />
                </button>
                <button
                  onClick={handleSubscribeClick}
                  className="px-3 py-2 bg-[#0066FF] text-white text-[9px] font-bold tracking-[0.08em] hover:bg-[#0055DB] transition-colors duration-150 uppercase rounded"
                >
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Menu - Enhanced */}
          <div className={`md:hidden border-t border-[#e0e0e0] bg-[#fafafa] overflow-hidden transition-all duration-300 ease-out ${mobileMenuOpen ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'}`}>
            <div className="container py-3">
              {/* Home Link */}
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 py-3 text-[12px] font-bold text-[#222] hover:text-[#000] border-b border-[#e8e8e8] uppercase tracking-[0.08em] transition-colors duration-150"
              >
                <HomeIcon className="w-4 h-4" />
                Home
              </Link>

              {/* Category Links with colored left border */}
              {siteConfig.mainNav.map((item) => {
                const accentColor = categoryColors[item.href] || '#c41e3a';
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between py-3 text-[12px] font-bold border-b border-[#e8e8e8] uppercase tracking-[0.08em] transition-colors duration-150 pl-3 ${active ? 'text-[#000] bg-[#f0f0f0]' : 'text-[#222] hover:text-[#000]'
                      }`}
                    style={{ borderLeftWidth: active ? '4px' : '3px', borderLeftColor: accentColor }}
                    aria-current={active ? 'page' : undefined}
                  >
                    {item.title}
                    <svg className={`w-4 h-4 ${active ? 'text-[#666]' : 'text-[#bbb]'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                );
              })}

              {/* Tradoi Link */}
              <a
                href={siteConfig.tradoi.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-3 text-[12px] font-bold text-[#0066cc] mt-3 pt-3 border-t-2 border-[#e0e0e0] uppercase tracking-[0.06em]"
              >
                Visit Tradoi Marketplace
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </div>
        </nav>
      </header>

      {/* Sticky Header - Simplified without large masthead */}
      <div
        className={`fixed top-0 left-0 right-0 z-50 bg-white border-b border-[#e0e0e0] transition-all duration-300 ease-out ${scrolled
            ? 'translate-y-0 opacity-100 shadow-md'
            : '-translate-y-full opacity-0 pointer-events-none'
          }`}
      >
        {/* Simplified Navigation Bar */}
        <div className="bg-white">
          <div className="container">
            {/* Desktop Sticky Nav */}
            <div className="hidden md:flex items-center justify-center h-[42px]">
              {/* Home Icon */}
              <Link
                href="/"
                className="flex items-center justify-center w-8 h-8 text-[#444] hover:text-[#111] transition-colors duration-150"
                aria-label="Home"
              >
                <HomeIcon className="w-4 h-4" />
              </Link>

              {/* Divider */}
              <div className="w-px h-4 bg-[#ddd] mx-2" />

              {/* Category Navigation */}
              {siteConfig.mainNav.map((item) => {
                const accentColor = categoryColors[item.href] || '#c41e3a';
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`nav-link relative h-[42px] flex items-center px-3 text-[10px] font-bold tracking-[0.08em] transition-colors duration-150 uppercase ${active ? 'text-[#000]' : 'text-[#222] hover:text-[#000]'
                      }`}
                    aria-current={active ? 'page' : undefined}
                  >
                    {item.title}
                    <span
                      className={`absolute bottom-0 left-1 right-1 h-[3px] transition-transform duration-200 origin-left ${active ? 'scale-x-100' : 'scale-x-0 hover-underline'
                        }`}
                      style={{ backgroundColor: accentColor }}
                    />
                  </Link>
                );
              })}

              {/* Divider */}
              <div className="w-px h-4 bg-[#ddd] mx-2" />

              {/* Search Button */}
              <button
                onClick={handleSearchClick}
                className="flex items-center gap-1 px-2 py-1.5 text-[10px] font-bold tracking-[0.04em] text-[#444] hover:text-[#111] transition-colors duration-150 uppercase"
                aria-label="Search"
              >
                <SearchIcon className="w-4 h-4" />
                <span>Search</span>
              </button>

              {/* Subscribe Button - Vibrant Blue */}
              <button
                onClick={handleSubscribeClick}
                className="ml-2 px-4 py-2 bg-[#0066FF] text-white text-[9px] font-bold tracking-[0.1em] hover:bg-[#0055DB] transition-colors duration-150 uppercase rounded"
              >
                Subscribe
              </button>
            </div>

            {/* Mobile Sticky Nav */}
            <div className="md:hidden flex items-center justify-between h-[44px]">
              {/* Menu toggle - Clean icon only */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 -ml-2 text-[#222] hover:text-[#000] transition-colors"
                aria-label="Toggle menu"
                aria-expanded={mobileMenuOpen}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {mobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>

              {/* Compact Logo - Smaller in sticky header */}
              <Link href="/" className="text-[14px] font-bold tracking-[-0.01em] text-[#111] uppercase">
                TRADE IN BHARAT
              </Link>

              {/* Actions */}
              <div className="flex items-center gap-1">
                <button onClick={handleSearchClick} className="p-2 text-[#444] hover:text-[#111] transition-colors" aria-label="Search">
                  <SearchIcon className="w-4 h-4" />
                </button>
                <button
                  onClick={handleSubscribeClick}
                  className="px-3 py-1.5 bg-[#0066FF] text-white text-[8px] font-bold tracking-[0.08em] uppercase hover:bg-[#0055DB] transition-colors rounded"
                >
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Header Mobile Menu - Duplicate for when scrolled */}
        <div className={`md:hidden border-t border-[#e0e0e0] bg-[#fafafa] overflow-hidden transition-all duration-300 ease-out ${mobileMenuOpen && scrolled ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="container py-3">
            {/* Home Link */}
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center gap-3 py-3 text-[12px] font-bold border-b border-[#e8e8e8] uppercase tracking-[0.08em] transition-colors duration-150 ${isActive('/') ? 'text-[#000] bg-[#f0f0f0]' : 'text-[#222] hover:text-[#000]'
                }`}
              aria-current={isActive('/') ? 'page' : undefined}
            >
              <HomeIcon className="w-4 h-4" />
              Home
            </Link>

            {/* Category Links with colored left border */}
            {siteConfig.mainNav.map((item) => {
              const accentColor = categoryColors[item.href] || '#c41e3a';
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between py-3 text-[12px] font-bold border-b border-[#e8e8e8] uppercase tracking-[0.08em] transition-colors duration-150 pl-3 ${active ? 'text-[#000] bg-[#f0f0f0]' : 'text-[#222] hover:text-[#000]'
                    }`}
                  style={{ borderLeftWidth: active ? '4px' : '3px', borderLeftColor: accentColor }}
                  aria-current={active ? 'page' : undefined}
                >
                  {item.title}
                  <svg className={`w-4 h-4 ${active ? 'text-[#666]' : 'text-[#bbb]'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              );
            })}

            {/* Tradoi Link */}
            <a
              href={siteConfig.tradoi.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between py-3 text-[12px] font-bold text-[#0066cc] mt-3 pt-3 border-t-2 border-[#e0e0e0] uppercase tracking-[0.06em]"
            >
              Visit Tradoi Marketplace
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
