import { Metadata } from 'next';
import Link from 'next/link';
import { getArticlesByCategory } from '@/lib/content';
import { siteConfig } from '@/lib/config';
import ArticleCard from '@/components/articles/ArticleCard';

export const metadata: Metadata = {
  title: siteConfig.categoryMeta.videos.title,
  description: siteConfig.categoryMeta.videos.description,
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default function VideosPage() {
  const articles = getArticlesByCategory('videos');

  return (
    <div className="min-h-screen bg-white">
      <header className="py-8 md:py-12 border-b border-[#ddd]">
        <div className="container">
          <h1 className="font-serif text-3xl md:text-4xl font-normal text-[#111]">
            {siteConfig.categoryMeta.videos.title}
          </h1>
          <p className="mt-3 text-lg text-[#666] max-w-2xl">
            {siteConfig.categoryMeta.videos.description}
          </p>
          <div className="mt-6">
            <a 
              href={siteConfig.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#c00] text-white text-sm font-medium hover:bg-[#a00] transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
              Subscribe on YouTube
            </a>
          </div>
        </div>
      </header>

      <section className="py-8">
        <div className="container">
          {articles.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-0 divide-y md:divide-y-0 divide-[#eee]">
              {articles.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          ) : (
            <div className="py-12 text-center">
              <p className="text-[#666] mb-4">Video content coming soon!</p>
              <p className="text-sm text-[#999]">
                In the meantime, subscribe to our{' '}
                <a 
                  href={siteConfig.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0080C3] hover:underline"
                >
                  YouTube channel
                </a>
                {' '}for the latest videos.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
