'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { categoryDisplayNames, Category } from '@/lib/config';

interface SearchResult {
  slug: string;
  category: Category;
  title: string;
  description: string;
}

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    // Handle escape key and focus trapping
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      // Focus trapping
      if (e.key === 'Tab' && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
          // Shift + Tab
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement?.focus();
          }
        } else {
          // Tab
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement?.focus();
          }
        }
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const performSearch = useCallback(async (searchQuery: string) => {
    if (searchQuery.length < 2) {
      setResults([]);
      return;
    }

    setIsSearching(true);
    
    try {
      const response = await fetch(`/api/search?q=${encodeURIComponent(searchQuery)}`);
      if (response.ok) {
        const data = await response.json();
        setResults(data.results.slice(0, 10));
      }
    } catch (error) {
      console.error('Search error:', error);
      setResults([]);
    } finally {
      setIsSearching(false);
    }
  }, []);

  useEffect(() => {
    // Debounce search
    const timeoutId = setTimeout(() => {
      performSearch(query);
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [query, performSearch]);

  const handleResultClick = () => {
    setQuery('');
    setResults([]);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div 
      className="modal-overlay animate-fade-in" 
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="search-modal-title"
    >
      <div 
        ref={modalRef}
        className="modal-content max-w-2xl animate-slide-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Header */}
        <div className="p-5 border-b border-[#e8e8e8]">
          <h2 id="search-modal-title" className="sr-only">Search articles</h2>
          <div className="relative">
            <svg 
              className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#888]" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full pl-11 pr-12 py-3 text-[17px] border-0 focus:outline-none focus:ring-0 text-[#1a1a1a] placeholder-[#888]"
              aria-label="Search articles"
            />
            <button
              ref={closeButtonRef}
              onClick={onClose}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-[#888] hover:text-[#1a1a1a] transition-colors duration-150"
              aria-label="Close search"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Search Results */}
        <div className="max-h-[60vh] overflow-y-auto">
          {query.length < 2 ? (
            <div className="p-10 text-center text-[#888]">
              <p className="text-[14px]">Type at least 2 characters to search</p>
            </div>
          ) : isSearching ? (
            <div className="p-10 text-center text-[#888]">
              <p className="text-[14px]">Searching...</p>
            </div>
          ) : results.length === 0 ? (
            <div className="p-10 text-center text-[#888]">
              <p className="text-[14px]">No results found for &quot;{query}&quot;</p>
              <p className="text-[12px] mt-2">Try different keywords</p>
            </div>
          ) : (
            <ul className="divide-y divide-[#f0f0f0]">
              {results.map((article) => {
                const categoryName = categoryDisplayNames[article.category] || article.category;
                return (
                  <li key={`${article.category}-${article.slug}`}>
                    <Link
                      href={`/${article.category}/${article.slug}`}
                      onClick={handleResultClick}
                      className="block p-5 hover:bg-[#fafafa] transition-colors duration-150"
                    >
                      <span className={`category-label category-label-${article.category}`}>
                        {categoryName}
                      </span>
                      <h3 className="mt-1.5 headline-small">
                        {article.title}
                      </h3>
                      <p className="mt-1.5 text-[13px] text-[#555] line-clamp-2 leading-[1.5]">
                        {article.description}
                      </p>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Search Footer */}
        <div className="p-4 border-t border-[#e8e8e8] bg-[#fafafa] text-[11px] text-[#888] flex items-center justify-between">
          <span>Press <kbd className="px-1.5 py-0.5 bg-white border border-[#d0d0d0] rounded text-[10px] font-mono">ESC</kbd> to close</span>
          <span>{results.length > 0 && `${results.length} result${results.length !== 1 ? 's' : ''}`}</span>
        </div>
      </div>
    </div>
  );
}
