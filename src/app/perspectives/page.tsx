import { Metadata } from 'next';
import { getArticlesByCategory } from '@/lib/content';
import { siteConfig } from '@/lib/config';
import ArticleCard from '@/components/articles/ArticleCard';

export const metadata: Metadata = {
  title: siteConfig.categoryMeta.perspectives.title,
  description: siteConfig.categoryMeta.perspectives.description,
};

export default function PerspectivesPage() {
  const articles = getArticlesByCategory('perspectives');

  return (
    <div className="min-h-screen bg-white">
      <header className="py-8 md:py-12 border-b border-[#ddd]">
        <div className="container">
          <h1 className="font-serif text-3xl md:text-4xl font-normal text-[#111]">
            {siteConfig.categoryMeta.perspectives.title}
          </h1>
          <p className="mt-3 text-lg text-[#666] max-w-2xl">
            {siteConfig.categoryMeta.perspectives.description}
          </p>
          <div className="mt-4 p-4 bg-[#fff8e6] border-l-4 border-[#f59e0b] text-sm text-[#92400e] max-w-2xl">
            <strong>Note:</strong> Articles in this section represent personal viewpoints of expert contributors and do not necessarily reflect the views of Trade in Bharat or Tradoi.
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
              <p className="text-[#666]">No articles yet. Check back soon!</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
