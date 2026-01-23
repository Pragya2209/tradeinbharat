import Link from 'next/link';
import { getFeaturedArticles, getRecentArticles, getArticlesByCategory, getCategoryDisplayName } from '@/lib/content';
import { siteConfig, Category } from '@/lib/config';
import ArticleImage from '@/components/ui/ArticleImage';
import FeaturedSlideshow from '@/components/ui/FeaturedSlideshow';

// Reading time icon component
function ClockIcon() {
  return (
    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

// Section Header Component - WSJ Style with breathing room
function SectionHeader({ 
  title, 
  href, 
  viewAll = true 
}: { 
  title: string; 
  href: string; 
  viewAll?: boolean;
}) {
  return (
    <div className="section-header">
      <h2 className="section-header-title">{title}</h2>
      {viewAll && (
        <Link href={href} className="section-header-link">
          View All
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      )}
    </div>
  );
}

// Text-Only Article Component (for left column - WSJ style) - Equal sizing
function TextOnlyArticle({ article, isFirst = false }: { article: ReturnType<typeof getFeaturedArticles>[0]; isFirst?: boolean }) {
  const categoryDisplayName = getCategoryDisplayName(article.category);
  
  return (
    <article className={`group py-5 first:pt-0`}>
      <Link href={`/${article.category}/${article.slug}`} className="block">
        {/* Category Label */}
        <span className={`category-label category-label-${article.category} text-[10px]`}>
          {categoryDisplayName}
        </span>
        
        {/* Headline - Equal size for all articles */}
        <h2 className="text-[22px] md:text-[26px] leading-[1.1] font-serif font-bold text-[#111] mt-1.5 group-hover:text-[#0066cc] transition-colors duration-150 tracking-[-0.025em]">
          {article.title}
        </h2>
        
        {/* Description - Consistent */}
        <p className="mt-2.5 text-[14px] text-[#555] leading-[1.5] line-clamp-2">
          {article.description}
        </p>
        
        {/* Meta */}
        <div className="mt-2 flex items-center gap-1.5 meta-text text-[11px]">
          <ClockIcon />
          <span>{article.readingTime}</span>
        </div>
      </Link>
    </article>
  );
}

// Large Featured Image Article (for center column - WSJ style) - More compact
function LargeFeaturedArticle({ article }: { article: ReturnType<typeof getRecentArticles>[0] | null }) {
  if (!article) return null;
  const categoryDisplayName = getCategoryDisplayName(article.category);
  
  return (
    <Link href={`/${article.category}/${article.slug}`} className="block group">
      {/* Large Image Area - Slightly smaller aspect ratio */}
      <div className="relative aspect-[4/3] md:aspect-[3/2] overflow-hidden bg-[#1a1a1a]">
        <ArticleImage
          src={article.featuredImage}
          alt={article.featuredImageAlt || article.title}
          category={article.category}
          fill
          sizes="(max-width: 768px) 100vw, 40vw"
          className="transition-transform duration-300 group-hover:scale-[1.02]"
          priority
        />
      </div>
      {/* Content below image - Tighter spacing */}
      <div className="mt-3">
        <span className={`category-label category-label-${article.category} text-[10px]`}>
          {categoryDisplayName}
        </span>
        <h3 className="text-[20px] md:text-[24px] font-serif font-bold leading-[1.1] mt-1.5 text-[#111] group-hover:text-[#0066cc] transition-colors duration-150 tracking-[-0.025em]">
          {article.title}
        </h3>
        <p className="mt-2 text-[13px] text-[#555] leading-[1.5] line-clamp-2">
          {article.description}
        </p>
        <div className="mt-2 flex items-center gap-1.5 meta-text text-[11px]">
          <ClockIcon />
          <span>{article.readingTime}</span>
        </div>
      </div>
    </Link>
  );
}

// Small Image Article (for center column bottom - WSJ style) - More compact
function SmallImageArticle({ article }: { article: ReturnType<typeof getRecentArticles>[0] }) {
  const categoryDisplayName = getCategoryDisplayName(article.category);
  
  return (
    <Link href={`/${article.category}/${article.slug}`} className="block group">
      {/* Image - Smaller */}
      <div className="relative aspect-[16/10] overflow-hidden bg-[#1a1a1a]">
        <ArticleImage
          src={article.featuredImage}
          alt={article.featuredImageAlt || article.title}
          category={article.category}
          fill
          sizes="(max-width: 768px) 50vw, 15vw"
          className="transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>
      {/* Content - Tighter */}
      <div className="mt-2">
        <span className={`category-label category-label-${article.category} text-[9px]`}>
          {categoryDisplayName}
        </span>
        <h3 className="text-[14px] md:text-[15px] font-serif font-bold leading-[1.2] mt-1 text-[#111] group-hover:text-[#0066cc] transition-colors duration-150 line-clamp-2 tracking-[-0.01em]">
          {article.title}
        </h3>
        <div className="mt-1.5 flex items-center gap-1 meta-text text-[10px]">
          <ClockIcon />
          <span>{article.readingTime}</span>
        </div>
      </div>
    </Link>
  );
}

// Story Item Component - Compact list item for right column - Even more compact
function StoryItem({ 
  article, 
  showDescription = false,
  showImage = false,
}: { 
  article: ReturnType<typeof getRecentArticles>[0];
  showDescription?: boolean;
  showImage?: boolean;
}) {
  const categoryDisplayName = getCategoryDisplayName(article.category);
  
  return (
    <article className="group py-3 first:pt-0">
      <Link href={`/${article.category}/${article.slug}`} className="flex gap-3">
        {/* Content */}
        <div className="flex-1 min-w-0">
          <span className={`category-label category-label-${article.category} text-[9px]`}>
            {categoryDisplayName}
          </span>
          <h3 className="text-[14px] font-serif font-bold leading-[1.25] mt-1 text-[#111] group-hover:text-[#0066cc] transition-colors duration-150 line-clamp-2 tracking-[-0.01em]">
            {article.title}
          </h3>
          {showDescription && (
            <p className="mt-1.5 text-[12px] text-[#555] line-clamp-2 leading-[1.4]">
              {article.description}
            </p>
          )}
          <div className="mt-1.5 flex items-center gap-1 meta-text text-[10px]">
            <ClockIcon />
            <span>{article.readingTime}</span>
          </div>
        </div>
        
        {/* Thumbnail - Smaller */}
        {showImage && (
          <div className="flex-shrink-0 w-16 h-16 overflow-hidden bg-[#1a1a1a] relative">
            <ArticleImage
              src={article.featuredImage}
              alt={article.featuredImageAlt || article.title}
              category={article.category}
              fill
              sizes="64px"
              className="w-full h-full"
            />
          </div>
        )}
      </Link>
    </article>
  );
}

// Article Card with Image - For category sections - More compact
function ArticleCard({ article }: { article: ReturnType<typeof getRecentArticles>[0] }) {
  const categoryDisplayName = getCategoryDisplayName(article.category);
  
  return (
    <article className="article-card group">
      <Link href={`/${article.category}/${article.slug}`} className="block">
        {/* Image - Slightly smaller aspect ratio */}
        <div className="article-card-image aspect-[16/10] bg-[#1a1a1a] relative">
          <ArticleImage
            src={article.featuredImage}
            alt={article.featuredImageAlt || article.title}
            category={article.category}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
          />
        </div>
        
        {/* Content - Tighter */}
        <div className="pt-2.5">
          <span className={`category-label category-label-${article.category} text-[9px]`}>
            {categoryDisplayName}
          </span>
          <h3 className="text-[15px] font-serif font-bold leading-[1.2] mt-1 text-[#111] group-hover:text-[#0066cc] transition-colors duration-150 line-clamp-2 tracking-[-0.01em]">
            {article.title}
          </h3>
          <div className="mt-1.5 flex items-center gap-1 text-[10px] text-[#888]">
            <ClockIcon />
            <span>{article.readingTime}</span>
          </div>
        </div>
      </Link>
    </article>
  );
}

// Category Section Component - Tighter spacing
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
    <section className="py-8 border-t-[3px] border-[#111]">
      <div className="container">
        <SectionHeader title={title} href={href} />
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {articles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </div>
    </section>
  );
}

// Perspectives Section - Special styling with WSJ Opinion-like treatment
function PerspectivesSection() {
  const articles = getArticlesByCategory('views').slice(0, 3);
  
  if (articles.length === 0) return null;

  return (
    <section className="py-8 bg-[#faf8f5] border-t-[3px] border-[#c41e3a]">
      <div className="container">
        <div className="flex items-center gap-3 mb-5">
          <h2 className="text-[11px] font-black uppercase tracking-[0.12em] text-[#c41e3a]">
            Perspectives
          </h2>
          <div className="flex-1 h-px bg-[#e5ddd5]" />
          <Link 
            href="/views" 
            className="section-header-link"
          >
            View All
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
        <div className="px-3 py-2.5 bg-white border-l-[3px] border-l-[#c65d00] text-[12px] text-[#8b5a2b] mb-6">
          <strong>Note:</strong> Views expressed are personal opinions of expert contributors.
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {articles.map((article) => (
            <article key={article.slug} className="group">
              <Link href={`/${article.category}/${article.slug}`}>
                <h3 className="text-[20px] md:text-[22px] font-serif font-bold leading-[1.15] text-[#111] group-hover:text-[#0066cc] transition-colors duration-150 tracking-[-0.02em]">
                  {article.title}
                </h3>
                <p className="mt-2 text-[13px] text-[#555] line-clamp-2 leading-[1.5]">
                  {article.description}
                </p>
                <div className="mt-2 flex items-center gap-1 meta-text text-[10px]">
                  <ClockIcon />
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

// Videos Section - Refined
function VideoSection() {
  const videos = getArticlesByCategory('videos').slice(0, 2);
  
  if (videos.length === 0) return null;

  return (
    <section className="py-8 border-t-[3px] border-[#111]">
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
              <div className="relative aspect-video bg-[#0a0a0a] overflow-hidden">
                <ArticleImage
                  src={video.featuredImage}
                  alt={video.featuredImageAlt || video.title}
                  category="videos"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center group-hover:bg-[#c41e3a] transition-colors duration-200 border border-white/20">
                    <svg className="w-4 h-4 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-4">
                  <span className="text-[9px] font-bold uppercase tracking-[0.1em] text-[#c41e3a]">
                    Video
                  </span>
                  <h3 className="mt-1 text-[16px] md:text-[18px] font-serif font-bold leading-[1.2] text-white tracking-[-0.01em]">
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
  const recentArticles = getRecentArticles(12);
  
  // WSJ-style layout distribution (adapts to available content):
  // Left column: Text-only articles (articles after first 3 for slideshow)
  // Center column: Featured slideshow with top 3 articles
  // Right column: Compact articles with thumbnails
  
  // Distribute articles based on available count
  const totalArticles = recentArticles.length;
  
  // First 3 articles go to slideshow (center column)
  // Next articles go to left column
  // Remaining go to right column
  let leftColumnArticles: typeof recentArticles = [];
  let rightColumnArticles: typeof recentArticles = [];
  
  if (totalArticles > 3) {
    // Articles 4-6 go to left column (text-only)
    leftColumnArticles = recentArticles.slice(3, Math.min(7, totalArticles));
  }
  if (totalArticles > 7) {
    // Remaining articles go to right column
    rightColumnArticles = recentArticles.slice(7, 11);
  }

  // Check if we have enough content to show the right column
  const showRightColumn = rightColumnArticles.length > 0;

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Top Stories (WSJ-style 3-column layout) */}
      <section className="py-8 md:py-10">
        <div className="container">
          {/* Section Header */}
          <div className="section-header mb-6">
            <h2 className="section-header-title">Top Stories</h2>
          </div>
          
          {/* Three Column Layout - WSJ Style */}
          <div className={`grid ${showRightColumn ? 'lg:grid-cols-12' : 'lg:grid-cols-9'} gap-0`}>
            {/* LEFT COLUMN: Text-only articles (5/12 or 5/9) */}
            <div className={`${showRightColumn ? 'lg:col-span-5' : 'lg:col-span-5'} lg:pr-8 lg:border-r border-[#e0e0e0]`}>
              {leftColumnArticles.length > 0 ? (
                <div className="divide-y divide-[#e0e0e0]">
                  {leftColumnArticles.map((article, index) => (
                    <TextOnlyArticle 
                      key={article.slug} 
                      article={article} 
                      isFirst={index === 0}
                    />
                  ))}
                </div>
              ) : (
                <div className="py-12 text-center">
                  <h2 className="headline-large">
                    Business & Trade Knowledge for India
                  </h2>
                  <p className="mt-4 text-[#555]">
                    India-first knowledge platform for MSMEs, exporters, and business professionals.
                  </p>
                </div>
              )}
            </div>

            {/* CENTER COLUMN: Featured Slideshow (4/12 or 4/9) */}
            <div className={`${showRightColumn ? 'lg:col-span-4 lg:px-8 lg:border-r border-[#e8e8e8]' : 'lg:col-span-4 lg:pl-8'} mt-8 lg:mt-0`}>
              {/* Featured Slideshow - Top 3 articles */}
              <FeaturedSlideshow articles={recentArticles} />
            </div>

            {/* RIGHT COLUMN: Latest section with thumbnails (3/12) - Only show if we have content */}
            {showRightColumn && (
              <div className="lg:col-span-3 lg:pl-8 mt-8 lg:mt-0">
                <div className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#555] pb-2 border-b-2 border-[#1a1a1a] mb-0">
                  Latest
                </div>
                <div className="divide-y divide-[#f0f0f0]">
                  {rightColumnArticles.map((article) => (
                    <StoryItem 
                      key={article.slug} 
                      article={article} 
                      showDescription={false}
                      showImage={true}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Category Sections */}
      <CategorySection category="learn" title="Learn" href="/learn" />
      <CategorySection category="opportunities" title="Opportunities" href="/opportunities" />
      
      {/* Perspectives Section - Special Design */}
      <PerspectivesSection />
      
      <CategorySection category="policies" title="Policies & Compliance" href="/policies" />
      <CategorySection category="insights" title="Insights" href="/insights" />
      
      {/* Videos Section */}
      <VideoSection />

      {/* Newsletter CTA Section - Refined */}
      <section className="py-10 bg-[#f8f8f8] border-t-[3px] border-[#111]">
        <div className="container">
          <div className="max-w-md mx-auto text-center">
            <h2 className="text-[24px] md:text-[28px] font-serif font-bold leading-[1.1] text-[#111] tracking-[-0.02em]">
              Stay informed on Indian business & trade
            </h2>
            <p className="mt-3 text-[14px] text-[#555] leading-[1.5]">
              Get the latest insights, guides, and opportunities delivered to your inbox.
            </p>
            <form className="mt-6 flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-4 py-2.5 border border-[#ccc] text-[13px] focus:outline-none focus:border-[#111] transition-colors duration-150 bg-white"
                required
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-[#111] text-white text-[11px] font-bold tracking-[0.08em] hover:bg-[#333] transition-colors duration-150 uppercase"
              >
                Subscribe
              </button>
            </form>
            <p className="mt-3 text-[11px] text-[#888]">
              No spam. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </section>

      {/* Tradoi CTA Section - More compact */}
      <section className="py-10 bg-[#111] text-white">
        <div className="container">
          <div className="max-w-lg mx-auto text-center">
            {/* Badge */}
            <span className="inline-block text-[9px] font-bold uppercase tracking-[0.15em] text-[#666] mb-3">
              From the Tradoi Network
            </span>
            
            {/* Headline */}
            <h2 className="text-[24px] md:text-[28px] font-serif font-bold leading-[1.1] text-white tracking-[-0.02em]">
              Ready to grow your business?
            </h2>
            
            {/* Description */}
            <p className="mt-3 text-[14px] text-[#888] leading-[1.5]">
              Join thousands of Indian businesses on Tradoi — India&apos;s most trusted B2B marketplace 
              for verified buyers and sellers.
            </p>
            
            {/* CTA Button */}
            <div className="mt-6">
              <a
                href={siteConfig.tradoi.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-[#111] text-[11px] font-bold tracking-[0.08em] hover:bg-[#f0f0f0] transition-colors duration-150 uppercase"
              >
                Visit Tradoi
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
