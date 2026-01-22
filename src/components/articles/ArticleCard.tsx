import Link from 'next/link';
import { formatDate } from '@/lib/utils';
import { Article } from '@/lib/content';

interface ArticleCardProps {
  article: Article;
  variant?: 'default' | 'compact' | 'featured';
  showImage?: boolean;
  showDescription?: boolean;
}

export default function ArticleCard({ 
  article, 
  variant = 'default',
  showImage = false,
  showDescription = true 
}: ArticleCardProps) {
  if (variant === 'compact') {
    return (
      <article className="group py-3 first:pt-0">
        <Link href={`/${article.category}/${article.slug}`} className="block">
          <span className="category-label">{article.category}</span>
          <h3 className="mt-1 headline-small text-[#111] group-hover:text-[#0080C3] transition-colors line-clamp-2">
            {article.title}
          </h3>
          <div className="mt-2 meta-text text-xs">
            {article.readingTime}
          </div>
        </Link>
      </article>
    );
  }

  if (variant === 'featured') {
    return (
      <article className="group">
        <Link href={`/${article.category}/${article.slug}`} className="block">
          {showImage && (
            <div className="aspect-[16/9] bg-gradient-to-br from-[#f8f8f8] to-[#eee] mb-4 flex items-center justify-center">
              <span className="font-serif text-4xl text-[#ddd]">TIB</span>
            </div>
          )}
          <span className="category-label">{article.category}</span>
          <h2 className="mt-2 headline-large text-[#111] group-hover:text-[#0080C3] transition-colors">
            {article.title}
          </h2>
          <p className="mt-3 summary-text leading-relaxed">
            {article.description}
          </p>
          <div className="mt-3 meta-text flex items-center gap-2">
            <span>{article.readingTime}</span>
            <span>·</span>
            <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
          </div>
        </Link>
      </article>
    );
  }

  // Default variant
  return (
    <article className="group py-4 first:pt-0 border-b border-[#eee] last:border-b-0">
      <Link href={`/${article.category}/${article.slug}`} className="block">
        <span className="category-label">{article.category}</span>
        <h3 className="mt-1 headline-small text-[#111] group-hover:text-[#0080C3] transition-colors">
          {article.title}
        </h3>
        {showDescription && (
          <p className="mt-2 summary-text text-sm line-clamp-2">
            {article.description}
          </p>
        )}
        <div className="mt-2 meta-text text-xs flex items-center gap-2">
          <span>{article.readingTime}</span>
          <span>·</span>
          <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
        </div>
      </Link>
    </article>
  );
}
