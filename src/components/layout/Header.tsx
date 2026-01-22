'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { siteConfig } from '@/lib/config';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    setCurrentDate(new Date().toLocaleDateString('en-IN', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    }));

    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="bg-white">
      {/* Top utility bar - Subtle, light design */}
      <div className="border-b border-[#e5e5e5] bg-[#fafafa]">
        <div className="container flex items-center justify-between py-2 text-xs">
          <div className="flex items-center gap-6">
            <span className="text-[#666]">{currentDate}</span>
          </div>
          <div className="flex items-center gap-4">
            <a 
              href={siteConfig.tradoi.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-1 text-[#0080C3] hover:text-[#005A8C] transition-colors font-medium"
            >
              Visit Tradoi
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
            <div className="hidden md:block w-px h-3 bg-[#ddd]" />
            <a 
              href={siteConfig.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[#666] hover:text-[#c00] transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
              <span className="hidden sm:inline text-xs">YouTube</span>
            </a>
            <div className="w-px h-3 bg-[#ddd]" />
            <button 
              className="flex items-center gap-1.5 text-[#666] hover:text-[#111] transition-colors"
              aria-label="Search"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <span className="hidden sm:inline text-xs">Search</span>
            </button>
          </div>
        </div>
      </div>

      {/* Masthead - Elegant centered logo */}
      <div className="py-6 md:py-8">
        <div className="container text-center">
          <Link href="/" className="inline-block group">
            {/* Main Title */}
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl tracking-tight text-[#111] font-bold leading-none">
              <span className="inline-block">Trade</span>
              <span className="inline-block mx-1.5 md:mx-2 text-[#C72C35] font-normal italic">in</span>
              <span className="inline-block">Bharat</span>
            </h1>
            {/* Tagline */}
            <div className="mt-2 flex items-center justify-center gap-3">
              <div className="h-px w-8 bg-[#ccc]" />
              <p className="text-[10px] md:text-[11px] tracking-[0.2em] text-[#888] uppercase">
                Business & Trade Knowledge
              </p>
              <div className="h-px w-8 bg-[#ccc]" />
            </div>
          </Link>
        </div>
      </div>

      {/* Main Navigation - Clean with prominent border */}
      <nav className={`border-t-2 border-b border-[#111] bg-white transition-shadow duration-300 ${scrolled ? 'sticky top-0 z-50 shadow-md' : ''}`}>
        <div className="container">
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center justify-center">
            {siteConfig.mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative px-5 py-3 text-[13px] font-semibold tracking-wide text-[#222] hover:text-[#0080C3] transition-colors group uppercase"
              >
                {item.title}
                {/* Animated underline */}
                <span className="absolute bottom-0 left-5 right-5 h-[2px] bg-[#C72C35] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
              </Link>
            ))}
          </div>

          {/* Mobile Navigation Toggle */}
          <div className="md:hidden flex items-center justify-between py-3">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex items-center gap-2 p-2 -ml-2 hover:bg-[#f5f5f5] transition-colors"
              aria-label="Toggle menu"
            >
              <svg className="w-5 h-5 text-[#222]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
              <span className="text-sm font-semibold uppercase tracking-wide">Menu</span>
            </button>
            {/* Compact logo for mobile sticky */}
            {scrolled && (
              <Link href="/" className="font-serif text-lg font-bold tracking-tight text-[#111]">
                TIB
              </Link>
            )}
            <div className="w-20" />
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#ddd] bg-white">
            <div className="container py-2">
              {siteConfig.mainNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-4 text-sm font-semibold text-[#222] hover:text-[#0080C3] border-b border-[#eee] last:border-b-0 uppercase tracking-wide"
                >
                  {item.title}
                  <svg className="w-4 h-4 text-[#999]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              ))}
              <a
                href={siteConfig.tradoi.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-4 text-sm font-semibold text-[#0080C3] mt-2 pt-4 border-t border-[#ddd]"
              >
                Visit Tradoi Marketplace
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
