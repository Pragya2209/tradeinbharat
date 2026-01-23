import Link from 'next/link';
import Image from 'next/image';
import { formatDate } from '@/lib/utils';
import { siteConfig, categoryDisplayNames, Category } from '@/lib/config';
import type { Article } from '@/lib/types';

/**
 * Get the display name for a category
 */
function getCategoryDisplayName(category: Category): string {
  return categoryDisplayNames[category] || category;
}

interface ArticleCardProps {
  article: Article;
  variant?: 'default' | 'compact' | 'featured' | 'hero' | 'horizontal' | 'vertical';
  showImage?: boolean;
  showDescription?: boolean;
  showCategory?: boolean;
  imageAspect?: '16/9' | '4/3' | '1/1' | '3/2';
}

// Professional placeholder image component - muted, sophisticated
function PlaceholderImage({ category, className = '' }: { category: string; className?: string }) {
  return (
    <div className={`image-fallback image-fallback-${category} ${className}`}>
      <div className="image-fallback-icon">
        <PlaceholderIcon category={category} />
      </div>
    </div>
  );
}

// Minimal placeholder icons
function PlaceholderIcon({ category }: { category: string }) {
  const icons: Record<string, React.ReactNode> = {
    learn: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    opportunities: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    policies: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    insights: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    views: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
    videos: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  };
  
  return icons[category] || icons.learn;
}

// Reading time icon
function ClockIcon() {
  return (
    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

export default function ArticleCard({ 
  article, 
  variant = 'default',
  showImage = true,
  showDescription = true,
  showCategory = true,
  imageAspect = '16/9'
}: ArticleCardProps) {
  const categoryDisplayName = getCategoryDisplayName(article.category);
  const articleUrl = `/${article.category}/${article.slug}`;
  
  // Hero variant - Large featured article with prominent image
  if (variant === 'hero') {
    return (
      <article className="group">
        <Link href={articleUrl} className="block">
          {/* Featured Image */}
          <div className="relative aspect-[16/9] overflow-hidden bg-[#1a1a1a] mb-4">
            {article.featuredImage ? (
              <Image
                src={article.featuredImage}
                alt={article.featuredImageAlt || article.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                sizes="(max-width: 768px) 100vw, 60vw"
                priority
              />
            ) : (
              <PlaceholderImage category={article.category} className="w-full h-full absolute inset-0" />
            )}
          </div>
          
          {/* Content */}
          {showCategory && (
            <span className={`category-label category-label-${article.category} text-[10px]`}>
              {categoryDisplayName}
            </span>
          )}
          <h2 className="mt-1.5 text-[28px] md:text-[36px] font-serif font-bold leading-[1.08] text-[#111] group-hover:text-[#0066cc] transition-colors tracking-[-0.03em]">
            {article.title}
          </h2>
          {showDescription && (
            <p className="mt-3 text-[15px] text-[#555] leading-[1.5] line-clamp-3">
              {article.description}
            </p>
          )}
          <div className="mt-3 flex items-center gap-1.5 text-[11px] text-[#888]">
            <ClockIcon />
            <span>{article.readingTime}</span>
          </div>
        </Link>
      </article>
    );
  }
  
  // Horizontal variant - Image on left, content on right
  if (variant === 'horizontal') {
    return (
      <article className="group">
        <Link href={articleUrl} className="flex gap-3">
          {/* Image */}
          {showImage && (
            <div className="flex-shrink-0 w-20 h-20 md:w-28 md:h-20 overflow-hidden bg-[#1a1a1a] relative">
              {article.featuredImage ? (
                <Image
                  src={article.featuredImage}
                  alt={article.featuredImageAlt || article.title}
                  width={112}
                  height={80}
                  className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-[1.02]"
                />
              ) : (
                <PlaceholderImage category={article.category} className="w-full h-full absolute inset-0" />
              )}
            </div>
          )}
          
          {/* Content */}
          <div className="flex-1 min-w-0">
            {showCategory && (
              <span className={`category-label category-label-${article.category} text-[9px]`}>
                {categoryDisplayName}
              </span>
            )}
            <h3 className="mt-1 font-serif text-[15px] font-bold text-[#111] group-hover:text-[#0066cc] transition-colors leading-[1.2] line-clamp-2 tracking-[-0.01em]">
              {article.title}
            </h3>
            {showDescription && (
              <p className="mt-1.5 text-[12px] text-[#555] line-clamp-2 leading-[1.4]">
                {article.description}
              </p>
            )}
            <div className="mt-1.5 flex items-center gap-1 text-[10px] text-[#888]">
              <ClockIcon />
              <span>{article.readingTime}</span>
            </div>
          </div>
        </Link>
      </article>
    );
  }
  
  // Vertical variant - Image on top, content below
  if (variant === 'vertical') {
    return (
      <article className="group">
        <Link href={articleUrl} className="block">
          {/* Image */}
          {showImage && (
            <div className={`relative aspect-[${imageAspect}] overflow-hidden bg-[#1a1a1a] mb-2.5`}>
              {article.featuredImage ? (
                <Image
                  src={article.featuredImage}
                  alt={article.featuredImageAlt || article.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              ) : (
                <PlaceholderImage category={article.category} className="w-full h-full absolute inset-0" />
              )}
            </div>
          )}
          
          {/* Content */}
          {showCategory && (
            <span className={`category-label category-label-${article.category} text-[9px]`}>
              {categoryDisplayName}
            </span>
          )}
          <h3 className="mt-1 font-serif text-[16px] font-bold text-[#111] group-hover:text-[#0066cc] transition-colors leading-[1.2] line-clamp-2 tracking-[-0.01em]">
            {article.title}
          </h3>
          {showDescription && (
            <p className="mt-1.5 text-[13px] text-[#555] line-clamp-2 leading-[1.4]">
              {article.description}
            </p>
          )}
          <div className="mt-2 flex items-center gap-1 text-[10px] text-[#888]">
            <ClockIcon />
            <span>{article.readingTime}</span>
          </div>
        </Link>
      </article>
    );
  }

  // Compact variant - Minimal, for sidebars
  if (variant === 'compact') {
    return (
      <article className="group py-2.5 first:pt-0">
        <Link href={articleUrl} className="block">
          {showCategory && (
            <span className={`category-label category-label-${article.category} text-[9px]`}>
              {categoryDisplayName}
            </span>
          )}
          <h3 className="mt-1 font-serif text-[14px] font-bold text-[#111] group-hover:text-[#0066cc] transition-colors line-clamp-2 leading-[1.2] tracking-[-0.01em]">
            {article.title}
          </h3>
          <div className="mt-1.5 flex items-center gap-1 text-[10px] text-[#888]">
            <ClockIcon />
            <span>{article.readingTime}</span>
          </div>
        </Link>
      </article>
    );
  }

  // Featured variant - Medium prominence
  if (variant === 'featured') {
    return (
      <article className="group">
        <Link href={articleUrl} className="block">
          {showImage && (
            <div className="relative aspect-[16/9] overflow-hidden bg-[#1a1a1a] mb-3">
              {article.featuredImage ? (
                <Image
                  src={article.featuredImage}
                  alt={article.featuredImageAlt || article.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              ) : (
                <PlaceholderImage category={article.category} className="w-full h-full absolute inset-0" />
              )}
            </div>
          )}
          {showCategory && (
            <span className={`category-label category-label-${article.category} text-[10px]`}>
              {categoryDisplayName}
            </span>
          )}
          <h2 className="mt-1.5 text-[22px] md:text-[26px] font-serif font-bold leading-[1.1] text-[#111] group-hover:text-[#0066cc] transition-colors tracking-[-0.02em]">
            {article.title}
          </h2>
          {showDescription && (
            <p className="mt-2 text-[14px] text-[#555] leading-[1.5] line-clamp-3">
              {article.description}
            </p>
          )}
          <div className="mt-2.5 flex items-center gap-1.5 text-[11px] text-[#888]">
            <ClockIcon />
            <span>{article.readingTime}</span>
            <span className="text-[#ccc]">·</span>
            <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
          </div>
        </Link>
      </article>
    );
  }

  // Default variant - Standard list item
  return (
    <article className="group py-3 first:pt-0 border-b border-[#e8e8e8] last:border-b-0">
      <Link href={articleUrl} className="flex gap-3">
        {/* Content */}
        <div className="flex-1 min-w-0">
          {showCategory && (
            <span className={`category-label category-label-${article.category} text-[9px]`}>
              {categoryDisplayName}
            </span>
          )}
          <h3 className="mt-1 font-serif text-[15px] font-bold text-[#111] group-hover:text-[#0066cc] transition-colors line-clamp-2 leading-[1.2] tracking-[-0.01em]">
            {article.title}
          </h3>
          {showDescription && (
            <p className="mt-1.5 text-[12px] text-[#555] line-clamp-2 leading-[1.4]">
              {article.description}
            </p>
          )}
          <div className="mt-1.5 flex items-center gap-1 text-[10px] text-[#888]">
            <ClockIcon />
            <span>{article.readingTime}</span>
            <span className="text-[#ccc]">·</span>
            <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
          </div>
        </div>
        
        {/* Thumbnail */}
        {showImage && (
          <div className="flex-shrink-0 w-16 h-16 overflow-hidden bg-[#1a1a1a] relative">
            {article.featuredImage ? (
              <Image
                src={article.featuredImage}
                alt={article.featuredImageAlt || article.title}
                width={64}
                height={64}
                className="object-cover w-full h-full"
              />
            ) : (
              <PlaceholderImage category={article.category} className="w-full h-full absolute inset-0" />
            )}
          </div>
        )}
      </Link>
    </article>
  );
}
