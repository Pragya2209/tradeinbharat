import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getArticle, getAllSlugs, getRelatedArticles } from '@/lib/content';
import { markdownToHtml } from '@/lib/markdown';
import { siteConfig } from '@/lib/config';
import { formatDate } from '@/lib/utils';
import YouTubeEmbed from '@/components/ui/YouTubeEmbed';
import ArticleCard from '@/components/articles/ArticleCard';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllSlugs('learn');
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle('learn', slug);
  
  if (!article) {
    return { title: 'Article Not Found' };
  }

  return {
    title: article.title,
    description: article.description,
    openGraph: {
      title: article.title,
      description: article.description,
      type: 'article',
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      authors: [article.author],
      tags: article.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.description,
    },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticle('learn', slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = getRelatedArticles('learn', slug, 3);
  const contentHtml = await markdownToHtml(article.content);

  return (
    <article className="min-h-screen bg-white">
      {/* Article Header */}
      <header className="py-8 md:py-12 border-b border-[#eee]">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            {/* Category */}
            <Link 
              href="/learn" 
              className="category-label hover:text-[#0080C3] transition-colors"
            >
              Learn
            </Link>
            
            {/* Headline */}
            <h1 className="mt-4 font-serif text-3xl md:text-4xl lg:text-5xl font-normal leading-tight text-[#111]">
              {article.title}
            </h1>
            
            {/* Description */}
            <p className="mt-4 text-lg md:text-xl text-[#444] leading-relaxed">
              {article.description}
            </p>
            
            {/* Byline */}
            <div className="mt-6 pt-4 border-t border-[#eee]">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                <span className="font-medium text-[#111]">By {article.author}</span>
                <span className="text-[#999]">|</span>
                <time dateTime={article.publishedAt} className="text-[#666]">
                  {formatDate(article.publishedAt)}
                </time>
                <span className="text-[#999]">|</span>
                <span className="text-[#666]">{article.readingTime}</span>
              </div>
            </div>

            {/* Tags */}
            {article.tags.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {article.tags.map((tag) => (
                  <span 
                    key={tag}
                    className="px-2 py-1 text-xs text-[#666] bg-[#f5f5f5] uppercase tracking-wide"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* YouTube Video (if present) */}
      {article.youtubeId && (
        <div className="py-8 bg-[#f8f8f8] border-b border-[#eee]">
          <div className="container">
            <div className="max-w-3xl mx-auto">
              <YouTubeEmbed videoId={article.youtubeId} title={article.title} />
            </div>
          </div>
        </div>
      )}

      {/* Article Content */}
      <div className="py-8 md:py-12">
        <div className="container">
          <div 
            className="article-content"
            dangerouslySetInnerHTML={{ __html: contentHtml }}
          />
        </div>
      </div>

      {/* Share Section */}
      <div className="border-t border-[#eee]">
        <div className="container">
          <div className="max-w-3xl mx-auto py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="text-sm text-[#666]">
              Written by <span className="font-medium text-[#111]">{article.author}</span>
            </div>
            
            <div className="flex items-center gap-1">
              <span className="text-xs text-[#666] mr-2">Share:</span>
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent(`${siteConfig.url}/learn/${slug}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-[#666] hover:text-[#1DA1F2] hover:bg-[#f5f5f5] transition-colors"
                aria-label="Share on Twitter"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(`${siteConfig.url}/learn/${slug}`)}&title=${encodeURIComponent(article.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-[#666] hover:text-[#0A66C2] hover:bg-[#f5f5f5] transition-colors"
                aria-label="Share on LinkedIn"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(`${article.title} - ${siteConfig.url}/learn/${slug}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-[#666] hover:text-[#25D366] hover:bg-[#f5f5f5] transition-colors"
                aria-label="Share on WhatsApp"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="py-8 md:py-12 bg-[#f8f8f8] border-t border-[#eee]">
          <div className="container">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-sm font-sans font-semibold uppercase tracking-wider text-[#111] pb-3 border-b-2 border-[#111] mb-6">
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
      <section className="py-8 md:py-12 bg-[#111] text-white">
        <div className="container text-center">
          <p className="text-xs font-sans uppercase tracking-wider text-[#888] mb-3">
            From the Tradoi Network
          </p>
          <h2 className="font-serif text-2xl md:text-3xl font-normal">
            Ready to find verified business partners?
          </h2>
          <p className="mt-3 text-[#999] max-w-lg mx-auto">
            Join Tradoi — India&apos;s trusted B2B marketplace for verified buyers and sellers.
          </p>
          <a
            href={siteConfig.tradoi.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-white text-[#111] text-sm font-medium hover:bg-[#f5f5f5] transition-colors"
          >
            Explore Tradoi
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </section>

      {/* Back to Category */}
      <div className="py-6 border-t border-[#eee]">
        <div className="container">
          <Link 
            href="/learn"
            className="inline-flex items-center gap-2 text-sm text-[#666] hover:text-[#0080C3] transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Learn
          </Link>
        </div>
      </div>
    </article>
  );
}
