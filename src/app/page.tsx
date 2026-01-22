import Link from 'next/link';
import { getFeaturedArticles, getRecentArticles, getArticlesByCategory } from '@/lib/content';
import { siteConfig, Category } from '@/lib/config';
import { formatDate } from '@/lib/utils';

// Reading time icon component
function ReadingTimeIcon() {
  return (
    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

// Lead Story Component - WSJ Style Hero with BOLD headline
function LeadStory({ article }: { article: ReturnType<typeof getFeaturedArticles>[0] }) {
  return (
    <article className="group">
      <Link href={`/${article.category}/${article.slug}`} className="block">
        {/* Category Label */}
        <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#C72C35] mb-2">
          {article.category}
        </span>
        
        {/* Headline - BOLD like WSJ */}
        <h2 className="font-serif text-[2.25rem] md:text-[2.75rem] leading-[1.08] font-bold text-[#111] group-hover:text-[#0080C3] transition-colors tracking-tight">
          {article.title}
        </h2>
        
        {/* Description */}
        <p className="mt-4 text-[17px] text-[#444] leading-relaxed">
          {article.description}
        </p>
        
        {/* Meta - Reading time only */}
        <div className="mt-4 flex items-center gap-1.5 text-[13px] text-[#888]">
          <ReadingTimeIcon />
          <span>{article.readingTime}</span>
        </div>
      </Link>
    </article>
  );
}

// Featured Visual Block - With Image Placeholder
function FeaturedVisual({ article }: { article: ReturnType<typeof getRecentArticles>[0] | null }) {
  if (!article) return null;
  
  return (
    <Link href={`/${article.category}/${article.slug}`} className="block group">
      {/* Image Area */}
      <div className="relative aspect-[16/10] bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] overflow-hidden">
        {/* Decorative pattern */}
        <div className="absolute inset-0 opacity-20">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#grid)" />
          </svg>
        </div>
        {/* Content overlay */}
        <div className="absolute inset-0 flex items-center justify-center p-6">
          <div className="text-center">
            <span className="inline-block px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white/90 border border-white/30 mb-4">
              Featured
            </span>
            <h3 className="font-serif text-xl md:text-2xl font-bold text-white leading-tight group-hover:text-[#7dd3fc] transition-colors">
              {article.title}
            </h3>
          </div>
        </div>
      </div>
      {/* Caption */}
      <div className="mt-3 flex items-center gap-1.5 text-xs text-[#888]">
        <ReadingTimeIcon />
        <span>{article.readingTime}</span>
      </div>
    </Link>
  );
}

// Story Item - Compact WSJ Style with BOLDER headlines
function StoryItem({ 
  article, 
  showDescription = true,
  showImage = false,
  variant = 'default'
}: { 
  article: ReturnType<typeof getRecentArticles>[0];
  showDescription?: boolean;
  showImage?: boolean;
  variant?: 'default' | 'compact' | 'numbered';
}) {
  return (
    <article className={`group ${variant === 'compact' ? 'py-3' : 'py-4'} first:pt-0`}>
      <Link href={`/${article.category}/${article.slug}`} className="flex gap-4">
        {/* Content */}
        <div className="flex-1 min-w-0">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#C72C35]">
            {article.category}
          </span>
          {/* Bolder headline */}
          <h3 className={`mt-1 font-serif text-[#111] font-semibold group-hover:text-[#0080C3] transition-colors leading-snug ${
            variant === 'compact' ? 'text-[15px]' : 'text-[17px]'
          }`}>
            {article.title}
          </h3>
          {showDescription && (
            <p className="mt-2 text-sm text-[#666] line-clamp-2 leading-relaxed">
              {article.description}
            </p>
          )}
          <div className="mt-2 flex items-center gap-1.5 text-xs text-[#888]">
            <ReadingTimeIcon />
            <span>{article.readingTime}</span>
          </div>
        </div>
        
        {/* Thumbnail */}
        {showImage && (
          <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-[#f5f5f5] to-[#e8e8e8] overflow-hidden">
            <div className="w-full h-full flex items-center justify-center text-[#ccc] font-serif text-sm font-bold">
              TIB
            </div>
          </div>
        )}
      </Link>
    </article>
  );
}

// Section Header - WSJ Style with PROMINENT thick rule
function SectionHeader({ 
  title, 
  href, 
  viewAll = true,
  variant = 'default'
}: { 
  title: string; 
  href: string; 
  viewAll?: boolean;
  variant?: 'default' | 'prominent';
}) {
  return (
    <div className={`flex items-end justify-between mb-5 pb-2 ${
      variant === 'prominent' 
        ? 'border-b-[3px] border-[#111]' 
        : 'border-b-2 border-[#333]'
    }`}>
      <h2 className={`font-sans font-bold uppercase tracking-wide text-[#111] ${
        variant === 'prominent' ? 'text-sm' : 'text-xs'
      }`}>
        {title}
      </h2>
      {viewAll && (
        <Link 
          href={href} 
          className="text-xs font-semibold text-[#0080C3] hover:text-[#005A8C] transition-colors flex items-center gap-1"
        >
          View All
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      )}
    </div>
  );
}

// Category Section - 4 Column Grid
function CategorySection({ 
  category, 
  title,
  href,
}: { 
  category: Category; 
  title: string;
  href: string;
}) {
  const articles = getArticlesByCategory(category).slice(0, 4);
  
  if (articles.length === 0) return null;

  return (
    <section className="py-8 border-t-2 border-[#e0e0e0]">
      <div className="container">
        <SectionHeader title={title} href={href} />
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {articles.map((article) => (
            <StoryItem 
              key={article.slug} 
              article={article} 
              showDescription={false}
              variant="compact"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// Perspective Section - Special styling
function PerspectiveSection() {
  const articles = getArticlesByCategory('perspectives').slice(0, 3);
  
  if (articles.length === 0) return null;

  return (
    <section className="py-10 bg-[#FDF6E3] border-t-4 border-[#C72C35]">
      <div className="container">
        <div className="flex items-center gap-3 mb-6">
          <h2 className="font-sans font-bold text-sm uppercase tracking-wide text-[#C72C35]">
            Perspectives
          </h2>
          <div className="flex-1 h-px bg-[#e5dcc3]" />
          <Link 
            href="/perspectives" 
            className="text-xs font-semibold text-[#0080C3] hover:underline"
          >
            View All →
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {articles.map((article) => (
            <article key={article.slug} className="group">
              <Link href={`/${article.category}/${article.slug}`}>
                {/* Bolder headline */}
                <h3 className="font-serif text-xl font-semibold text-[#111] group-hover:text-[#0080C3] transition-colors leading-snug">
                  {article.title}
                </h3>
                <p className="mt-2 text-sm text-[#666] line-clamp-2">
                  {article.description}
                </p>
                <div className="mt-3 flex items-center gap-1.5 text-xs text-[#888]">
                  <ReadingTimeIcon />
                  <span>{article.readingTime}</span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// Video Section
function VideoSection() {
  const videos = getArticlesByCategory('videos').slice(0, 2);
  
  if (videos.length === 0) return null;

  return (
    <section className="py-8 border-t-2 border-[#e0e0e0]">
      <div className="container">
        <SectionHeader title="Videos" href="/videos" />
        <div className="grid md:grid-cols-2 gap-6">
          {videos.map((video) => (
            <Link 
              key={video.slug}
              href={`/videos/${video.slug}`}
              className="group block"
            >
              {/* Video Thumbnail */}
              <div className="relative aspect-video bg-[#111] overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-[#C72C35] transition-colors">
                    <svg className="w-5 h-5 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#C72C35]">
                    Video
                  </span>
                  {/* Bolder headline */}
                  <h3 className="mt-1 font-serif text-lg font-semibold text-white leading-snug">
                    {video.title}
                  </h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  const featuredArticles = getFeaturedArticles(1);
  const recentArticles = getRecentArticles(10);
  const featured = featuredArticles[0];
  
  // Get secondary stories (excluding the featured one)
  const secondaryStories = recentArticles.filter(a => a.slug !== featured?.slug);
  const rightColumnStories = secondaryStories.slice(0, 4);
  const middleColumnStories = secondaryStories.slice(4, 7);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Top Stories */}
      <section className="py-8 md:py-10">
        <div className="container">
          {/* Section Header - Prominent */}
          <SectionHeader title="Top Stories" href="/learn" viewAll={false} variant="prominent" />
          
          {/* Three Column Layout */}
          <div className="grid lg:grid-cols-12 gap-0">
            {/* Lead Story - Left Column */}
            <div className="lg:col-span-5 lg:pr-8 lg:border-r-2 border-[#e0e0e0]">
              {featured ? (
                <LeadStory article={featured} />
              ) : (
                <div className="py-12 text-center">
                  <h2 className="font-serif text-3xl font-bold text-[#111]">
                    Business & Trade Knowledge for India
                  </h2>
                  <p className="mt-4 text-[#666]">
                    India-first knowledge platform for MSMEs, exporters, and business professionals.
                  </p>
                </div>
              )}
            </div>

            {/* Middle Column - Featured Visual + More Stories */}
            <div className="lg:col-span-4 lg:px-8 lg:border-r-2 border-[#e0e0e0] mt-8 lg:mt-0">
              <FeaturedVisual article={secondaryStories[0] || null} />
              
              {middleColumnStories.length > 0 && (
                <div className="mt-6 pt-6 border-t-2 border-[#e0e0e0]">
                  {middleColumnStories.map((article, index) => (
                    <div key={article.slug}>
                      <StoryItem article={article} showDescription={false} variant="compact" />
                      {index < middleColumnStories.length - 1 && (
                        <hr className="border-[#eee] my-0" />
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Right Column - Latest Stories */}
            <div className="lg:col-span-3 lg:pl-8 mt-8 lg:mt-0">
              <div className="text-xs font-bold uppercase tracking-wider text-[#666] pb-2 border-b-2 border-[#333] mb-0">
                Latest
              </div>
              {rightColumnStories.length > 0 ? (
                <div className="divide-y divide-[#e5e5e5]">
                  {rightColumnStories.map((article) => (
                    <StoryItem 
                      key={article.slug} 
                      article={article} 
                      showDescription={true}
                      showImage={true}
                    />
                  ))}
                </div>
              ) : (
                <p className="py-4 text-sm text-[#666]">More articles coming soon.</p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Category Sections */}
      <CategorySection category="learn" title="Learn" href="/learn" />
      <CategorySection category="opportunities" title="Opportunities" href="/opportunities" />
      
      {/* Perspectives Section - Special Design */}
      <PerspectiveSection />
      
      <CategorySection category="policies" title="Policies & Compliance" href="/policies" />
      <CategorySection category="insights" title="Insights" href="/insights" />
      
      {/* Videos Section */}
      <VideoSection />

      {/* Tradoi CTA Section - Professional Design */}
      <section className="py-14 bg-[#f8f8f8] border-t-2 border-[#e0e0e0]">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            {/* Badge */}
            <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-[#888] mb-4">
              From the Tradoi Network
            </span>
            
            {/* Headline */}
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#111] leading-tight">
              Ready to grow your business?
            </h2>
            
            {/* Description */}
            <p className="mt-4 text-[#666] leading-relaxed max-w-lg mx-auto">
              Join thousands of Indian businesses on Tradoi — India&apos;s most trusted B2B marketplace 
              for verified buyers and sellers.
            </p>
            
            {/* CTA Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={siteConfig.tradoi.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#0080C3] text-white text-sm font-semibold tracking-wide hover:bg-[#006da8] transition-colors"
              >
                Visit Tradoi
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
              <a
                href={siteConfig.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-[#ddd] text-[#333] text-sm font-semibold tracking-wide hover:border-[#0080C3] hover:text-[#0080C3] transition-colors"
              >
                <svg className="w-4 h-4 text-[#c00]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
                Subscribe on YouTube
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
