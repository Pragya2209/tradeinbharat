import Link from 'next/link';
import { formatDate } from '@/lib/utils';
import { Article } from '@/lib/content';

interface FeaturedArticleProps {
  article: Article;
}

export default function FeaturedArticle({ article }: FeaturedArticleProps) {
  return (
    <article className="group">
      <Link href={`/${article.category}/${article.slug}`} className="block">
        <span className="category-label">{article.category}</span>
        <h2 className="mt-2 headline-large text-[#111] group-hover:text-[#0080C3] transition-colors">
          {article.title}
        </h2>
        <p className="mt-4 summary-text text-lg leading-relaxed">
          {article.description}
        </p>
        <div className="mt-4 meta-text flex items-center gap-3">
          <span className="font-medium text-[#222]">{article.author}</span>
          <span>·</span>
          <span>{article.readingTime}</span>
          <span>·</span>
          <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
        </div>
      </Link>
    </article>
  );
}
