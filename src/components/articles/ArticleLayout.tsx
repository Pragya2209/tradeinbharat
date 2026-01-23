'use client';

import { useState, useEffect, ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { siteConfig, categoryDisplayNames, Category } from '@/lib/config';
import { formatDate } from '@/lib/utils';
import type { Article, TOCItem } from '@/lib/types';
import ReadingProgress from '@/components/ui/ReadingProgress';
import AdSlot, { SidebarAdStack } from '@/components/ads/AdSlot';
import ArticleCard from './ArticleCard';

/**
 * Get the display name for a category (client-safe version)
 */
function getCategoryDisplayName(category: Category): string {
  return categoryDisplayNames[category] || category;
}

interface ArticleLayoutProps {
  article: Article;
  contentHtml: string;
  relatedArticles?: Article[];
  children?: ReactNode;
}

/**
 * Extract headings from HTML content for Table of Contents
 */
function extractHeadings(html: string): TOCItem[] {
  if (typeof window === 'undefined') return [];
  
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  const headingElements = doc.querySelectorAll('h2, h3');
  
  const items: TOCItem[] = [];
  headingElements.forEach((heading, index) => {
    const text = heading.textContent || '';
    // Skip TOC section if manually included
    if (text.toLowerCase().includes('table of contents')) return;
    
    const id = heading.id || `heading-${index}`;
    const level = parseInt(heading.tagName.charAt(1));
    
    items.push({ id, text, level });
  });
  
  return items;
}

/**
 * Table of Contents Component - Left Sidebar (Desktop)
 */
function TableOfContents({ 
  headings, 
  activeId 
}: { 
  headings: TOCItem[]; 
  activeId: string;
}) {
  const scrollToHeading = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  if (headings.length < 3) return null;

  return (
    <nav className="article-toc-sidebar" aria-label="Table of contents">
      <div className="article-toc-sticky">
        <h4 className="toc-title">In This Article</h4>
        <ul className="toc-list">
          {headings.map((heading) => (
            <li key={heading.id} className="toc-item">
              <button
                onClick={() => scrollToHeading(heading.id)}
                className={`
                  toc-link
                  ${heading.level === 3 ? 'toc-link-h3' : ''}
                  ${activeId === heading.id ? 'toc-link-active' : ''}
                `}
              >
                {heading.text}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

/**
 * Mobile Table of Contents - Collapsible
 */
function MobileTableOfContents({ headings }: { headings: TOCItem[] }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const scrollToHeading = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      setIsExpanded(false);
    }
  };

  if (headings.length < 3) return null;

  return (
    <div className={`toc-mobile ${isExpanded ? 'toc-mobile-expanded' : ''}`}>
      <button 
        className="toc-mobile-header"
        onClick={() => setIsExpanded(!isExpanded)}
        aria-expanded={isExpanded}
      >
        <span className="toc-mobile-title">
          Table of Contents ({headings.length} sections)
        </span>
        <svg 
          className="toc-mobile-icon" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div className="toc-mobile-content">
        <ul className="toc-list">
          {headings.map((heading) => (
            <li key={heading.id} className="toc-item">
              <button
                onClick={() => scrollToHeading(heading.id)}
                className={`toc-link ${heading.level === 3 ? 'toc-link-h3' : ''}`}
              >
                {heading.text}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/**
 * Share Buttons Component
 */
function ShareButtons({ article, slug }: { article: Article; slug: string }) {
  const articleUrl = `${siteConfig.url}/${article.category}/${slug}`;
  
  return (
    <div className="flex items-center gap-1">
      <span className="text-[11px] text-[#888] mr-2 uppercase tracking-[0.04em]">Share</span>
      <a
        href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent(articleUrl)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="p-2 text-[#888] hover:text-[#1DA1F2] transition-colors duration-150"
        aria-label="Share on Twitter"
      >
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      </a>
      <a
        href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(articleUrl)}&title=${encodeURIComponent(article.title)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="p-2 text-[#888] hover:text-[#0A66C2] transition-colors duration-150"
        aria-label="Share on LinkedIn"
      >
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      </a>
      <a
        href={`https://wa.me/?text=${encodeURIComponent(`${article.title} - ${articleUrl}`)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="p-2 text-[#888] hover:text-[#25D366] transition-colors duration-150"
        aria-label="Share on WhatsApp"
      >
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
    </div>
  );
}

/**
 * Insert mid-article ad after the 3rd H2 section
 */
function insertMidArticleAd(html: string): string {
  // Find all H2 tags
  const h2Regex = /<h2[^>]*>/gi;
  const matches = [...html.matchAll(h2Regex)];
  
  // If we have at least 4 H2s, insert ad after the 3rd one's content
  if (matches.length >= 4) {
    const thirdH2Match = matches[2];
    const fourthH2Match = matches[3];
    
    if (thirdH2Match.index !== undefined && fourthH2Match.index !== undefined) {
      const insertPosition = fourthH2Match.index;
      const adHtml = '<div class="mid-article-ad-placeholder" data-ad-slot="mid-article"></div>';
      return html.slice(0, insertPosition) + adHtml + html.slice(insertPosition);
    }
  }
  
  return html;
}

/**
 * ArticleLayout Component
 * 
 * Unified 3-column layout for all article pages:
 * - Left: Table of Contents (sticky on desktop)
 * - Center: Article content (max 720px)
 * - Right: Ad slots (sticky on desktop)
 * 
 * Features:
 * - Auto-generated TOC from H2/H3 headings
 * - Mobile-responsive collapsible TOC
 * - Strategic ad placements
 * - Reading progress bar
 * - Share buttons
 * - Related articles
 */
export default function ArticleLayout({
  article,
  contentHtml,
  relatedArticles = [],
  children,
}: ArticleLayoutProps) {
  const [headings, setHeadings] = useState<TOCItem[]>([]);
  const [activeId, setActiveId] = useState<string>('');
  const [processedHtml, setProcessedHtml] = useState(contentHtml);
  
  const categoryDisplayName = getCategoryDisplayName(article.category);
  const slug = article.slug;

  // Extract headings and process HTML
  useEffect(() => {
    const extractedHeadings = extractHeadings(contentHtml);
    setHeadings(extractedHeadings);
    
    // Insert mid-article ad placeholder
    const htmlWithAd = insertMidArticleAd(contentHtml);
    setProcessedHtml(htmlWithAd);
  }, [contentHtml]);

  // Track active heading for TOC highlighting
  useEffect(() => {
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-100px 0px -80% 0px',
        threshold: 0,
      }
    );

    headings.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [headings]);

  // Handle mid-article ad rendering
  useEffect(() => {
    const placeholder = document.querySelector('.mid-article-ad-placeholder');
    if (placeholder && !placeholder.hasChildNodes()) {
      // Create a container for the React component
      const container = document.createElement('div');
      container.className = 'mid-article-ad-container';
      placeholder.appendChild(container);
    }
  }, [processedHtml]);

  return (
    <>
      <ReadingProgress />
      
      <article className="min-h-screen bg-white">
        {/* Article Header */}
        <header className="py-10 md:py-14 border-b border-[#e8e8e8]">
          <div className="container">
            <div className="max-w-[720px] mx-auto">
              {/* Category */}
              <Link 
                href={`/${article.category}`}
                className={`category-label category-label-${article.category} hover:opacity-70 transition-opacity duration-150`}
              >
                {categoryDisplayName}
              </Link>
              
              {/* H1 Headline */}
              <h1 className="mt-4 font-serif text-[32px] md:text-[38px] lg:text-[42px] font-bold leading-[1.1] tracking-[-0.02em] text-[#1a1a1a]">
                {article.title}
              </h1>
              
              {/* Description (2-3 lines) */}
              <p className="mt-5 text-[17px] md:text-[18px] text-[#555] leading-[1.6]">
                {article.description}
              </p>
              
              {/* Byline */}
              <div className="mt-6 pt-5 border-t border-[#e8e8e8]">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px]">
                  <span className="font-medium text-[#1a1a1a]">By {article.author}</span>
                  <span className="text-[#d0d0d0]">·</span>
                  <time dateTime={article.publishedAt} className="text-[#888]">
                    {formatDate(article.publishedAt)}
                  </time>
                  <span className="text-[#d0d0d0]">·</span>
                  <span className="text-[#888]">{article.readingTime}</span>
                </div>
              </div>

              {/* Tags */}
              {article.tags.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {article.tags.map((tag) => (
                    <span 
                      key={tag}
                      className="px-2.5 py-1 text-[10px] text-[#555] bg-[#fafafa] border border-[#e8e8e8] uppercase tracking-[0.06em] font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Featured Image */}
        {article.featuredImage && (
          <div className="border-b border-[#e8e8e8]">
            <div className="container py-8">
              <div className="max-w-[900px] mx-auto">
                <div className="relative aspect-[16/9] overflow-hidden bg-[#fafafa]">
                  <Image
                    src={article.featuredImage}
                    alt={article.featuredImageAlt || article.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 900px"
                    priority
                  />
                </div>
                {article.featuredImageAlt && (
                  <p className="mt-3 text-[12px] text-[#888] text-center">
                    {article.featuredImageAlt}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Main Content Area - 3 Column Layout */}
        <div className="py-10 md:py-14">
          <div className="article-layout">
            {/* Left Sidebar - Table of Contents */}
            <TableOfContents headings={headings} activeId={activeId} />
            
            {/* Center - Article Content */}
            <main className="article-main">
              {/* Mobile TOC */}
              <MobileTableOfContents headings={headings} />
              
              {/* Article Content */}
              <div 
                className="article-content"
                dangerouslySetInnerHTML={{ __html: processedHtml }}
              />
              
              {/* Mid-Article Ad (rendered via CSS/JS, fallback) */}
              <div className="lg:hidden my-8">
                <AdSlot position="mid-article" />
              </div>
              
              {/* Custom content slot (for MDX components, etc.) */}
              {children}
            </main>
            
            {/* Right Sidebar - Ads */}
            <SidebarAdStack />
          </div>
        </div>

        {/* End of Article Ad */}
        <div className="border-t border-[#e8e8e8] py-8">
          <div className="container">
            <div className="max-w-[720px] mx-auto">
              <AdSlot position="end-article" />
            </div>
          </div>
        </div>

        {/* Share Section */}
        <div className="border-t border-[#e8e8e8]">
          <div className="container">
            <div className="max-w-[720px] mx-auto py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="text-[13px] text-[#555]">
                Written by <span className="font-medium text-[#1a1a1a]">{article.author}</span>
              </div>
              <ShareButtons article={article} slug={slug} />
            </div>
          </div>
        </div>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <section className="py-10 md:py-14 bg-[#fafafa] border-t border-[#e8e8e8]">
            <div className="container">
              <div className="max-w-5xl mx-auto">
                <h2 className="section-header-title pb-3 border-b-2 border-[#1a1a1a] mb-8">
                  Related Articles
                </h2>
                <div className="grid md:grid-cols-3 gap-8">
                  {relatedArticles.map((relatedArticle) => (
                    <ArticleCard 
                      key={relatedArticle.slug} 
                      article={relatedArticle}
                      variant="compact"
                    />
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Tradoi CTA */}
        <section className="py-12 md:py-16 bg-[#1a1a1a] text-white">
          <div className="container text-center">
            <p className="text-[11px] uppercase tracking-[0.12em] text-[#888] mb-4 font-medium">
              From the Tradoi Network
            </p>
            <h2 className="headline-large text-white">
              Ready to find verified business partners?
            </h2>
            <p className="mt-4 text-[16px] text-[#b0b0b0] max-w-md mx-auto leading-[1.6]">
              Join Tradoi — India&apos;s trusted B2B marketplace for verified buyers and sellers.
            </p>
            <a
              href={siteConfig.tradoi.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-8 px-8 py-4 bg-[#0066cc] text-white text-[13px] font-bold tracking-[0.04em] uppercase hover:bg-[#0077dd] transition-colors duration-150 rounded"
            >
              Explore Tradoi
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </section>

        {/* Back to Category */}
        <div className="py-6 border-t border-[#e8e8e8]">
          <div className="container">
            <Link 
              href={`/${article.category}`}
              className="inline-flex items-center gap-2 text-[13px] text-[#555] hover:text-[#0066cc] transition-colors duration-150"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
              </svg>
              Back to {categoryDisplayName}
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
