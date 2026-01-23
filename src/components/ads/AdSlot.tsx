'use client';

import Link from 'next/link';
import { siteConfig } from '@/lib/config';

/**
 * Ad Position Types
 * - sidebar-medium: 300x250 (Medium Rectangle)
 * - sidebar-large: 300x600 (Half Page)
 * - mid-article: Full width, appears after 3rd H2
 * - end-article: Full width, before related articles
 * - leaderboard: 728x90 (Header/Footer)
 */
export type AdPosition = 
  | 'sidebar-medium' 
  | 'sidebar-large' 
  | 'mid-article' 
  | 'end-article' 
  | 'leaderboard';

interface AdSlotProps {
  position: AdPosition;
  className?: string;
  /** If true, shows Tradoi banner. If false, shows placeholder for future Google Ads */
  showTradoiBanner?: boolean;
}

/**
 * Tradoi Banner - Promotional banner for Tradoi platform
 * Used as default ad content before Google AdSense approval
 */
function TradoiBannerContent({ position }: { position: AdPosition }) {
  const isCompact = position === 'sidebar-medium' || position === 'leaderboard';
  const isVertical = position === 'sidebar-large';
  
  if (isVertical) {
    return (
      <Link 
        href={siteConfig.tradoi.url}
        target="_blank"
        rel="noopener noreferrer"
        className="tradoi-banner ad-slot ad-slot-sidebar ad-slot-sidebar-large flex flex-col items-center justify-center text-center"
      >
        <div className="mb-4">
          <svg className="w-10 h-10 text-white/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>
        <div className="tradoi-banner-logo">Tradoi</div>
        <p className="tradoi-banner-text mb-4">
          India&apos;s trusted B2B marketplace for verified buyers &amp; sellers
        </p>
        <div className="space-y-2 mb-6">
          <div className="flex items-center gap-2 text-sm text-white/70">
            <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            <span>Verified Businesses</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-white/70">
            <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            <span>Pan-India Network</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-white/70">
            <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            <span>Free to Join</span>
          </div>
        </div>
        <span className="tradoi-banner-cta">
          Explore Tradoi
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </span>
      </Link>
    );
  }
  
  if (isCompact) {
    return (
      <Link 
        href={siteConfig.tradoi.url}
        target="_blank"
        rel="noopener noreferrer"
        className={`tradoi-banner ad-slot ${position === 'sidebar-medium' ? 'ad-slot-sidebar ad-slot-sidebar-medium' : 'ad-slot-leaderboard'} flex items-center justify-center gap-4`}
      >
        <div className="text-left">
          <div className="tradoi-banner-logo text-base">Tradoi</div>
          <p className="text-xs text-white/70 mt-0.5">Find verified B2B partners</p>
        </div>
        <span className="tradoi-banner-cta text-xs px-3 py-2">
          Join Free
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </span>
      </Link>
    );
  }
  
  // Mid-article and end-article (wider format)
  return (
    <Link 
      href={siteConfig.tradoi.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`tradoi-banner ad-slot ${position === 'mid-article' ? 'ad-slot-mid-article' : 'ad-slot-end-article'} flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6`}
    >
      <div className="flex items-center gap-3">
        <svg className="w-8 h-8 text-white hidden sm:block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
        <div className="text-center sm:text-left">
          <div className="text-lg font-bold text-white">Tradoi</div>
          <p className="text-sm text-[#d0d0d0] mt-1 mb-0">
            Connect with verified Indian businesses — buyers, sellers, and manufacturers
          </p>
        </div>
      </div>
      <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0066cc] text-white text-[12px] font-bold tracking-[0.04em] uppercase rounded hover:bg-[#0077dd] transition-colors whitespace-nowrap">
        Join Free
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
        </svg>
      </span>
    </Link>
  );
}

/**
 * Placeholder for future Google Ads
 * Shows a subtle placeholder indicating ad space
 */
function AdPlaceholder({ position }: { position: AdPosition }) {
  const sizeClasses: Record<AdPosition, string> = {
    'sidebar-medium': 'ad-slot-sidebar ad-slot-sidebar-medium',
    'sidebar-large': 'ad-slot-sidebar ad-slot-sidebar-large',
    'mid-article': 'ad-slot-mid-article',
    'end-article': 'ad-slot-end-article',
    'leaderboard': 'ad-slot-leaderboard',
  };
  
  return (
    <div className={`ad-slot ad-slot-placeholder ${sizeClasses[position]}`}>
      {/* Google AdSense code will go here */}
    </div>
  );
}

/**
 * AdSlot Component
 * 
 * Renders ad slots at strategic positions in the article.
 * Currently shows Tradoi promotional banners.
 * Can be switched to Google AdSense by setting showTradoiBanner to false.
 * 
 * @example
 * <AdSlot position="sidebar-medium" />
 * <AdSlot position="mid-article" />
 * <AdSlot position="end-article" />
 */
export default function AdSlot({ 
  position, 
  className = '',
  showTradoiBanner = true 
}: AdSlotProps) {
  return (
    <div className={`ad-slot-wrapper ${className}`}>
      <div className="ad-label">Advertisement</div>
      {showTradoiBanner ? (
        <TradoiBannerContent position={position} />
      ) : (
        <AdPlaceholder position={position} />
      )}
    </div>
  );
}

/**
 * Sidebar Ad Stack Component
 * Renders both sidebar ad slots (300x250 + 300x600) in a sticky container
 */
export function SidebarAdStack({ className = '' }: { className?: string }) {
  return (
    <aside className={`article-ad-sidebar ${className}`}>
      <div className="article-ad-sticky">
        <AdSlot position="sidebar-medium" />
        <AdSlot position="sidebar-large" />
      </div>
    </aside>
  );
}
