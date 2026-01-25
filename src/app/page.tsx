import Link from 'next/link';
import { getFeaturedArticles, getRecentArticles, getArticlesByCategory, getCategoryDisplayName, getArticlesBySlugs } from '@/lib/content';
import { siteConfig, Category, quickAccessTopics, featuredGuides, categoryStyles } from '@/lib/config';
import ArticleImage from '@/components/ui/ArticleImage';
import FeaturedSlideshow from '@/components/ui/FeaturedSlideshow';
import NewsletterCTA from '@/components/ui/NewsletterCTA';

// Reading time icon component
function ClockIcon() {
  return (
    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

// Section Header Component - WSJ Style with optional category color accent
function SectionHeader({
  title,
  href,
  viewAll = true,
  category,
}: {
  title: string;
  href: string;
  viewAll?: boolean;
  category?: Category;
}) {
  const accentClass = category ? `section-header-accented ${categoryStyles[category]?.sectionHeaderClass || ''}` : '';

  return (
    <div className={`section-header ${accentClass}`}>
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

// Quick Access Bar Component - Popular topics
function QuickAccessBar() {
  return (
    <div className="quick-access-bar">
      <span className="quick-access-label">Quick Access:</span>
      {quickAccessTopics.map((topic) => (
        <Link
          key={topic.href}
          href={topic.href}
          className="quick-access-link"
        >
          {topic.label}
        </Link>
      ))}
    </div>
  );
}

// Text-Only Article Component (for left column - WSJ style) - Equal sizing
function TextOnlyArticle({ article, isFirst = false }: { article: ReturnType<typeof getFeaturedArticles>[0]; isFirst?: boolean }) {
  const categoryDisplayName = getCategoryDisplayName(article.category);
  const pillClass = categoryStyles[article.category]?.pillSoftClass || 'pill-soft-learn';

  return (
    <article className={`group py-5 first:pt-0`}>
      <Link href={`/${article.category}/${article.slug}`} className="block">
        {/* Category Pill */}
        <span className={`pill ${pillClass}`}>
          {categoryDisplayName}
        </span>

        {/* Headline - Equal size for all articles */}
        <h2 className="text-[22px] md:text-[26px] leading-[1.1] font-serif font-bold text-[#111] mt-2 group-hover:text-[#0066cc] transition-colors duration-150 tracking-[-0.025em]">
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
          <h3 className="text-[14px] font-serif font-bold leading-[1.25] mt-1.5 text-[#111] group-hover:text-[#0066cc] transition-colors duration-150 line-clamp-2 tracking-[-0.01em]">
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
          <div className="flex-shrink-0 w-16 h-16 overflow-hidden bg-[#1a1a1a] relative rounded">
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
  const pillClass = categoryStyles[article.category]?.pillClass || 'pill-learn';

  // Format updated date for trust signal
  const updatedYear = new Date(article.updatedAt).getFullYear();
  const isRecent = updatedYear >= 2025;

  return (
    <article className="article-card group">
      <Link href={`/${article.category}/${article.slug}`} className="block">
        {/* Image - Slightly smaller aspect ratio */}
        <div className="article-card-image aspect-[16/10] bg-[#1a1a1a] relative overflow-hidden">
          <ArticleImage
            src={article.featuredImage}
            alt={article.featuredImageAlt || article.title}
            category={article.category}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
          />
        </div>

        {/* Content - Tighter */}
        <div className="pt-3">
          {/* Category Pill */}
          <span className={`pill ${pillClass}`}>
            {categoryDisplayName}
          </span>
          <h3 className="text-[15px] font-serif font-bold leading-[1.2] mt-2 text-[#111] group-hover:text-[#0066cc] transition-colors duration-150 line-clamp-2 tracking-[-0.01em]">
            {article.title}
          </h3>
          {/* Meta with trust indicator */}
          <div className="mt-2 flex items-center gap-2 text-[10px] text-[#888]">
            <span className="flex items-center gap-1">
              <ClockIcon />
              {article.readingTime}
            </span>
            {isRecent && (
              <>
                <span className="text-[#ccc]">·</span>
                <span className={`${isRecent ? 'text-[#0d7a3e] font-medium' : ''}`}>
                  Updated {updatedYear}
                </span>
              </>
            )}
          </div>
        </div>
      </Link>
    </article>
  );
}

// Category Section Component - With category-colored header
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
    <section className="py-8 border-t border-[#e0e0e0]">
      <div className="container">
        <SectionHeader title={title} href={href} category={category} />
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
    <section className="py-10 bg-gradient-to-b from-[#faf8f5] to-[#fff9f2] border-t-4 border-[#c41e3a]">
      <div className="container">
        {/* Section Header - Refined */}
        <div className="flex items-center gap-4 mb-6">
          <div className="flex items-center gap-2">
            {/* Opinion icon */}
            <svg className="w-4 h-4 text-[#c41e3a]" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 13V5a2 2 0 00-2-2H4a2 2 0 00-2 2v8a2 2 0 002 2h3l3 3 3-3h3a2 2 0 002-2zM5 7a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1zm1 3a1 1 0 100 2h3a1 1 0 100-2H6z" clipRule="evenodd" />
            </svg>
            <h2 className="text-[12px] font-black uppercase tracking-[0.1em] text-[#c41e3a]">
              Perspectives
            </h2>
          </div>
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

        {/* Editorial Note - Subtle disclaimer */}
        <div className="inline-flex items-center gap-2 px-3 py-2 bg-white/80 border border-[#e5ddd5] rounded text-[11px] text-[#8b6914] mb-8">
          <svg className="w-3.5 h-3.5 text-[#c65d00]" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
          <span>Views expressed are personal opinions of expert contributors</span>
        </div>

        {/* Article Grid */}
        <div className="grid md:grid-cols-3 gap-8 md:gap-10">
          {articles.map((article, index) => (
            <article key={article.slug} className="group relative">
              <Link href={`/${article.category}/${article.slug}`} className="block">
                {/* Large quotation mark */}
                <span className="absolute -top-2 -left-1 text-[48px] leading-none font-serif text-[#c41e3a]/10 select-none">
                  &ldquo;
                </span>

                <h3 className="text-[20px] md:text-[22px] font-serif font-bold leading-[1.2] text-[#1a1a1a] group-hover:text-[#c41e3a] transition-colors duration-150 tracking-[-0.02em] pl-3">
                  {article.title}
                </h3>
                <p className="mt-3 text-[13px] text-[#555] line-clamp-3 leading-[1.6] pl-3">
                  {article.description}
                </p>
                <div className="mt-3 flex items-center gap-1.5 meta-text text-[10px] pl-3">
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
                      <path d="M8 5v14l11-7z" />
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

  // Get curated "Most Useful Guides" for the center slideshow
  const essentialGuides = getArticlesBySlugs(featuredGuides);

  // WSJ-style layout distribution (adapts to available content):
  // Left column: Text-only articles (4/12 = 33%)
  // Center column: Essential Guides slideshow (5/12 = 42%)
  // Right column: Latest articles with thumbnails (3/12 = 25%)

  // Distribute articles based on available count
  const totalArticles = recentArticles.length;

  // Left column: Recent articles that aren't in essential guides (reduce to 3 for less text-heavy feel)
  const leftColumnArticles = recentArticles
    .filter(article => !featuredGuides.includes(article.slug as typeof featuredGuides[number]))
    .slice(0, 3);

  // Right column: More recent articles (increase to 5 for better fill)
  const rightColumnArticles = recentArticles
    .filter(article =>
      !featuredGuides.includes(article.slug as typeof featuredGuides[number]) &&
      !leftColumnArticles.some(a => a.slug === article.slug)
    )
    .slice(0, 5);

  // Check if we have enough content to show the right column
  const showRightColumn = rightColumnArticles.length > 0;

  return (
    <div className="min-h-screen bg-white">
      {/* Quick Access Bar */}
      <section className="bg-white border-b border-[#e8e8e8]">
        <div className="container">
          <QuickAccessBar />
        </div>
      </section>

      {/* Hero Section - Top Stories (WSJ-style 3-column layout) */}
      <section className="py-8 md:py-10">
        <div className="container">
          {/* Section Header */}
          <div className="section-header mb-6">
            <h2 className="section-header-title">Top Stories</h2>
          </div>

          {/* Three Column Layout - WSJ Style - Rebalanced proportions */}
          <div className={`grid ${showRightColumn ? 'lg:grid-cols-12' : 'lg:grid-cols-9'} gap-0`}>
            {/* LEFT COLUMN: Text-only articles (4/12 or 4/9 = 33%) */}
            <div className={`${showRightColumn ? 'lg:col-span-4' : 'lg:col-span-4'} lg:pr-6 lg:border-r border-[#e0e0e0]`}>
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

            {/* CENTER COLUMN: Essential Guides Slideshow (5/12 or 5/9 = 42%) */}
            <div className={`${showRightColumn ? 'lg:col-span-5 lg:px-6 lg:border-r border-[#e8e8e8]' : 'lg:col-span-5 lg:pl-6'} mt-8 lg:mt-0`}>
              {/* Header for Essential Guides */}
              <div className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#0d7a3e] pb-2 border-b border-[#e0e0e0] mb-4 flex items-center gap-2">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                </svg>
                Essential Guides
              </div>
              {/* Featured Slideshow - Curated Essential Guides */}
              <FeaturedSlideshow articles={essentialGuides.length > 0 ? essentialGuides : recentArticles} />
            </div>

            {/* RIGHT COLUMN: Latest section with thumbnails (3/12 = 25%) - Only show if we have content */}
            {showRightColumn && (
              <div className="lg:col-span-3 lg:pl-5 mt-8 lg:mt-0">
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

      {/* Official Resources Section - Trust Building */}
      <section className="py-10 bg-white border-t border-[#e8e8e8]">
        <div className="container">
          {/* Section Header */}
          <div className="flex items-center gap-3 mb-6">
            <svg className="w-4 h-4 text-[#0d7a3e]" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <h2 className="text-[11px] font-black uppercase tracking-[0.1em] text-[#333]">
              Official Resources
            </h2>
            <div className="flex-1 h-px bg-[#e8e8e8]" />
          </div>

          {/* Resource Links Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              { name: 'DGFT', description: 'Import Export Code', url: 'https://dgft.gov.in' },
              { name: 'GST Portal', description: 'Tax Compliance', url: 'https://gst.gov.in' },
              { name: 'Udyam', description: 'MSME Registration', url: 'https://udyamregistration.gov.in' },
              { name: 'GeM', description: 'Govt. e-Marketplace', url: 'https://gem.gov.in' },
              { name: 'ICEGATE', description: 'Customs Portal', url: 'https://icegate.gov.in' },
              { name: 'Startup India', description: 'DPIIT Recognition', url: 'https://startupindia.gov.in' },
            ].map((resource) => (
              <a
                key={resource.name}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col p-4 bg-[#fafafa] border border-[#e8e8e8] hover:border-[#0066cc] hover:bg-[#f0f7fd] transition-all duration-150"
              >
                <span className="text-[13px] font-bold text-[#111] group-hover:text-[#0066cc] transition-colors">
                  {resource.name}
                </span>
                <span className="text-[11px] text-[#666] mt-0.5">
                  {resource.description}
                </span>
                <svg className="w-3 h-3 text-[#888] mt-2 group-hover:text-[#0066cc] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            ))}
          </div>

          {/* Trust note */}
          <p className="mt-5 text-[11px] text-[#888] text-center">
            These are official government portals. Always verify URLs before submitting sensitive information.
          </p>
        </div>
      </section>

      {/* Newsletter CTA Section - With proper state management */}
      <NewsletterCTA />

      {/* Tradoi CTA Section - Premium Partner Highlight */}
      <section className="py-12 md:py-16 bg-gradient-to-br from-[#0a0a0a] via-[#111] to-[#1a1a1a] text-white relative overflow-hidden">
        {/* Subtle decorative pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />

        <div className="container relative">
          <div className="max-w-xl mx-auto text-center">
            {/* Network Badge */}
            <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.12em] text-[#999] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0066cc]" />
              From the Tradoi Network
            </span>

            {/* Headline */}
            <h2 className="text-[26px] md:text-[32px] font-serif font-bold leading-[1.1] text-white tracking-[-0.025em]" style={{ color: '#ffffff' }}>
              Ready to grow your business?
            </h2>

            {/* Description */}
            <p className="mt-4 text-[15px] text-[#c0c0c0] leading-[1.6] max-w-md mx-auto">
              Join thousands of Indian businesses on Tradoi — India&apos;s most trusted B2B marketplace
              for verified buyers and sellers.
            </p>

            {/* CTA Button */}
            <div className="mt-8">
              <a
                href={siteConfig.tradoi.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-white text-[#111] text-[12px] font-bold tracking-[0.06em] hover:bg-[#f0f0f0] transition-all duration-150 uppercase rounded-sm shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                style={{ color: '#111111' }}
              >
                Visit Tradoi Marketplace
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>

            {/* Trust indicator */}
            <p className="mt-6 text-[11px] text-[#888] flex items-center justify-center gap-2">
              <svg className="w-3.5 h-3.5 text-[#0d7a3e]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Verified businesses only
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
