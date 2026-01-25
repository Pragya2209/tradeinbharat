import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getArticle, getAllSlugs, getRelatedArticles } from '@/lib/content';
import { markdownToHtml } from '@/lib/markdown';
import ArticleLayout from '@/components/articles/ArticleLayout';
import { siteConfig } from '@/lib/config';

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

  const canonicalUrl = `${siteConfig.url}/learn/${slug}`;
  const ogImageUrl = article.featuredImage
    ? new URL(article.featuredImage, siteConfig.url).toString()
    : undefined;

  return {
    title: article.title,
    description: article.description,
    keywords: article.tags,
    authors: [{ name: article.author }],
    alternates: {
      canonical: canonicalUrl,
    },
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
      url: canonicalUrl,
      siteName: siteConfig.name,
      locale: 'en_IN',
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      authors: [article.author],
      tags: article.tags,
      images: ogImageUrl
        ? [
            {
              url: ogImageUrl,
              alt: article.featuredImageAlt || article.title,
            },
          ]
        : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.description,
      images: ogImageUrl ? [ogImageUrl] : undefined,
      creator: '@tradeinbharat',
    },
  };
}

export default async function LearnArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticle('learn', slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = getRelatedArticles('learn', slug, 3);
  const contentHtml = await markdownToHtml(article.content);

  return (
    <ArticleLayout
      article={article}
      contentHtml={contentHtml}
      relatedArticles={relatedArticles}
    />
  );
}
