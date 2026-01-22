import ArticleCard from './ArticleCard';
import { Article } from '@/lib/content';

interface ArticleGridProps {
  articles: Article[];
  columns?: 2 | 3 | 4;
  variant?: 'default' | 'compact';
  showDescription?: boolean;
}

export default function ArticleGrid({ 
  articles, 
  columns = 3, 
  variant = 'default',
  showDescription = true 
}: ArticleGridProps) {
  const gridCols = {
    2: 'md:grid-cols-2',
    3: 'md:grid-cols-3',
    4: 'md:grid-cols-4',
  };

  if (variant === 'compact') {
    return (
      <div className={`grid ${gridCols[columns]} gap-x-8 gap-y-0`}>
        {articles.map((article, index) => (
          <div key={article.slug} className={index > 0 ? 'border-t border-[#eee] md:border-t-0' : ''}>
            <ArticleCard 
              article={article} 
              variant="compact"
            />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={`grid ${gridCols[columns]} gap-x-8 gap-y-0 divide-y md:divide-y-0 divide-[#eee]`}>
      {articles.map((article) => (
        <ArticleCard 
          key={article.slug} 
          article={article} 
          showDescription={showDescription}
        />
      ))}
    </div>
  );
}
