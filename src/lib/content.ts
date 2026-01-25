import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { Category, categories, categoryDisplayNames } from './config';
import { calculateReadingTime } from './utils';
import type { Article } from './types';

// Re-export Article type for backward compatibility
export type { Article };

const contentDirectory = path.join(process.cwd(), 'content');

/**
 * Get the display name for a category
 */
export function getCategoryDisplayName(category: Category): string {
  return categoryDisplayNames[category] || category;
}

/**
 * Get all article slugs for a category
 */
export function getAllSlugs(category: Category): string[] {
  const categoryPath = path.join(contentDirectory, category);
  
  if (!fs.existsSync(categoryPath)) {
    return [];
  }
  
  const files = fs.readdirSync(categoryPath);
  return files
    .filter(file => file.endsWith('.mdx') || file.endsWith('.md'))
    .map(file => file.replace(/\.(mdx|md)$/, ''));
}

/**
 * Get a single article by category and slug
 */
export function getArticle(category: Category, slug: string): Article | null {
  const mdxPath = path.join(contentDirectory, category, `${slug}.mdx`);
  const mdPath = path.join(contentDirectory, category, `${slug}.md`);
  
  let filePath = '';
  if (fs.existsSync(mdxPath)) {
    filePath = mdxPath;
  } else if (fs.existsSync(mdPath)) {
    filePath = mdPath;
  } else {
    return null;
  }
  
  const fileContents = fs.readFileSync(filePath, 'utf8');
  const { data, content } = matter(fileContents);
  
  return {
    slug,
    category,
    title: data.title || 'Untitled',
    description: data.description || '',
    author: data.author || 'Trade in Bharat Team',
    publishedAt: data.publishedAt || new Date().toISOString(),
    updatedAt: data.updatedAt || data.publishedAt || new Date().toISOString(),
    tags: data.tags || [],
    readingTime: data.readingTime ? `${data.readingTime} min read` : calculateReadingTime(content),
    youtubeId: data.youtubeId || undefined,
    content,
    featured: data.featured || false,
    featuredImage: data.featuredImage || undefined,
    featuredImageAlt: data.featuredImageAlt || data.title || undefined,
  };
}

/**
 * Get all articles for a category
 */
export function getArticlesByCategory(category: Category): Article[] {
  const slugs = getAllSlugs(category);
  const articles = slugs
    .map(slug => getArticle(category, slug))
    .filter((article): article is Article => article !== null);
  
  // Sort by date, newest first
  return articles.sort((a, b) => 
    new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

/**
 * Get all articles across all categories
 */
export function getAllArticles(): Article[] {
  const allArticles: Article[] = [];
  
  for (const category of categories) {
    const articles = getArticlesByCategory(category);
    allArticles.push(...articles);
  }
  
  // Sort by date, newest first
  return allArticles.sort((a, b) => 
    new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

/**
 * Get featured articles
 */
export function getFeaturedArticles(limit: number = 3): Article[] {
  const allArticles = getAllArticles();
  
  // First, get articles marked as featured
  const featured = allArticles.filter(article => article.featured);
  
  // If not enough featured, fill with recent articles
  if (featured.length >= limit) {
    return featured.slice(0, limit);
  }
  
  const remaining = allArticles
    .filter(article => !article.featured)
    .slice(0, limit - featured.length);
  
  return [...featured, ...remaining];
}

/**
 * Get recent articles
 */
export function getRecentArticles(limit: number = 10): Article[] {
  return getAllArticles().slice(0, limit);
}

/**
 * Get related articles (same category, excluding current)
 */
export function getRelatedArticles(category: Category, currentSlug: string, limit: number = 3): Article[] {
  const articles = getArticlesByCategory(category);
  return articles
    .filter(article => article.slug !== currentSlug)
    .slice(0, limit);
}

/**
 * Search articles by query
 */
export function searchArticles(query: string): Article[] {
  const allArticles = getAllArticles();
  const lowerQuery = query.toLowerCase();
  
  return allArticles.filter(article => 
    article.title.toLowerCase().includes(lowerQuery) ||
    article.description.toLowerCase().includes(lowerQuery) ||
    article.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  );
}

/**
 * Get articles by slugs (for curated/featured lists)
 * Returns articles in the order of the slugs provided
 */
export function getArticlesBySlugs(slugs: readonly string[]): Article[] {
  const allArticles = getAllArticles();
  const articleMap = new Map<string, Article>();
  
  // Create a map of slug to article for O(1) lookup
  for (const article of allArticles) {
    articleMap.set(article.slug, article);
  }
  
  // Return articles in the order of slugs provided
  return slugs
    .map(slug => articleMap.get(slug))
    .filter((article): article is Article => article !== undefined);
}
