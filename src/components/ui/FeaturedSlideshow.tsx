'use client';

import Link from 'next/link';
import { useState, useEffect, useCallback, useRef } from 'react';
import ArticleImage from '@/components/ui/ArticleImage';
import { categoryDisplayNames, Category, categoryStyles } from '@/lib/config';

// Reading time icon component
function ClockIcon() {
  return (
    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

// Get display name for category
function getCategoryDisplayName(category: Category): string {
  return categoryDisplayNames[category] || category;
}

// Article type for slideshow
interface SlideshowArticle {
  slug: string;
  title: string;
  description: string;
  category: Category;
  featuredImage?: string;
  featuredImageAlt?: string;
  readingTime: string;
}

interface FeaturedSlideshowProps {
  articles: SlideshowArticle[];
}

export default function FeaturedSlideshow({ articles }: FeaturedSlideshowProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Touch/swipe state
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  
  // Get top 3 articles for slideshow
  const slideshowArticles = articles.slice(0, 3);
  
  // Navigation functions
  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % slideshowArticles.length);
  }, [slideshowArticles.length]);
  
  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + slideshowArticles.length) % slideshowArticles.length);
  }, [slideshowArticles.length]);
  
  // Auto-rotate every 5 seconds
  useEffect(() => {
    if (isPaused || slideshowArticles.length <= 1) return;
    
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide, slideshowArticles.length]);
  
  // Keyboard navigation
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prevSlide();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      nextSlide();
    }
  }, [nextSlide, prevSlide]);
  
  // Touch handlers for swipe gestures
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  
  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };
  
  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    
    const diff = touchStartX.current - touchEndX.current;
    const threshold = 50; // Minimum swipe distance
    
    if (Math.abs(diff) > threshold) {
      if (diff > 0) {
        // Swiped left -> next slide
        nextSlide();
      } else {
        // Swiped right -> previous slide
        prevSlide();
      }
    }
    
    // Reset
    touchStartX.current = null;
    touchEndX.current = null;
  };
  
  if (slideshowArticles.length === 0) return null;
  
  return (
    <div 
      ref={containerRef}
      className="featured-slideshow relative"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      tabIndex={0}
      role="region"
      aria-label="Featured articles slideshow"
      aria-roledescription="carousel"
    >
      {/* Slideshow Container */}
      <div className="relative overflow-hidden">
        {/* Slides */}
        <div className="relative">
          {slideshowArticles.map((article, index) => {
            const isActive = index === currentIndex;
            const articleCategoryName = getCategoryDisplayName(article.category);
            
            return (
              <div
                key={article.slug}
                className={`slideshow-slide ${isActive ? 'slideshow-slide-active' : 'slideshow-slide-inactive'}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`Slide ${index + 1} of ${slideshowArticles.length}: ${article.title}`}
                aria-hidden={!isActive}
              >
                <Link href={`/${article.category}/${article.slug}`} className="block group">
                  {/* Image */}
                  <div className="relative aspect-[4/3] md:aspect-[3/2] overflow-hidden bg-[#1a1a1a]">
                    <ArticleImage
                      src={article.featuredImage}
                      alt={article.featuredImageAlt || article.title}
                      category={article.category}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="transition-transform duration-500 group-hover:scale-[1.02]"
                      priority={index === 0}
                    />
                  </div>
                  
                  {/* Content */}
                  <div className="mt-4">
                    {/* Category Pill */}
                    <span className={`pill ${categoryStyles[article.category]?.pillClass || 'pill-learn'}`}>
                      {articleCategoryName}
                    </span>
                    <h3 className="text-[20px] md:text-[24px] font-serif font-bold leading-[1.1] mt-2.5 text-[#111] group-hover:text-[#0066cc] transition-colors duration-150 tracking-[-0.025em]">
                      {article.title}
                    </h3>
                    <p className="mt-2.5 text-[13px] text-[#555] leading-[1.5] line-clamp-2">
                      {article.description}
                    </p>
                    <div className="mt-2.5 flex items-center gap-1.5 meta-text text-[11px]">
                      <ClockIcon />
                      <span>{article.readingTime}</span>
                    </div>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
      
      {/* Dot Indicators */}
      {slideshowArticles.length > 1 && (
        <div 
          className="flex items-center justify-center gap-2 mt-4"
          role="tablist"
          aria-label="Slideshow navigation"
        >
          {slideshowArticles.map((article, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`slideshow-dot ${index === currentIndex ? 'slideshow-dot-active' : ''}`}
              role="tab"
              aria-selected={index === currentIndex}
              aria-label={`Go to slide ${index + 1}: ${article.title}`}
              aria-controls={`slide-${index}`}
            />
          ))}
        </div>
      )}
      
      {/* Progress bar indicator */}
      {slideshowArticles.length > 1 && !isPaused && (
        <div className="slideshow-progress mt-3">
          <div 
            className="slideshow-progress-bar"
            style={{ animationDuration: '5s' }}
            key={currentIndex}
          />
        </div>
      )}
    </div>
  );
}
