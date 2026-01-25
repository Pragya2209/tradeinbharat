import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getArticle, getAllSlugs, getRelatedArticles } from '@/lib/content';
import { markdownToHtml } from '@/lib/markdown';
import ArticleLayout from '@/components/articles/ArticleLayout';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllSlugs('opportunities');
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle('opportunities', slug);
  
  if (!article) {
    return { title: 'Article Not Found' };
  }

  return {
    title: article.title,
    description: article.description,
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
    openGraph: {
      title: article.title,
      description: article.description,
      type: 'article',
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      authors: [article.author],
      tags: article.tags,
      images: article.featuredImage ? [{ url: article.featuredImage }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.description,
      images: article.featuredImage ? [article.featuredImage] : undefined,
    },
  };
}

export default async function OpportunitiesArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticle('opportunities', slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = getRelatedArticles('opportunities', slug, 3);
  const contentHtml = await markdownToHtml(article.content);

  return (
    <ArticleLayout
      article={article}
      contentHtml={contentHtml}
      relatedArticles={relatedArticles}
    />
  );
}
