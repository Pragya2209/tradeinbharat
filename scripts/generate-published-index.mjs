#!/usr/bin/env node

/**
 * Generate Published Content Index
 * 
 * Scans content/<category>/*.mdx files and generates content/ALREADY_PUBLISHED.mdx
 * This runs automatically in prebuild/predev to keep the index up to date.
 */

import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const contentDir = path.join(rootDir, 'content');

// Categories that contain articles (matching src/lib/config.ts)
const categories = ['learn', 'opportunities', 'policies', 'insights', 'views', 'videos'];

// Category display names
const categoryDisplayNames = {
  learn: 'Learn',
  opportunities: 'Opportunities',
  policies: 'Policies',
  insights: 'Insights',
  views: 'Perspectives',
  videos: 'Videos',
};

/**
 * Get all articles from a category directory
 */
function getArticlesFromCategory(category) {
  const categoryPath = path.join(contentDir, category);
  
  if (!fs.existsSync(categoryPath)) {
    return [];
  }
  
  const files = fs.readdirSync(categoryPath);
  const articles = [];
  
  for (const file of files) {
    if (!file.endsWith('.mdx') && !file.endsWith('.md')) continue;
    
    const filePath = path.join(categoryPath, file);
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const { data } = matter(fileContents);
    
    const slug = file.replace(/\.(mdx|md)$/, '');
    
    articles.push({
      slug,
      category,
      title: data.title || 'Untitled',
      publishedAt: data.publishedAt || 'Unknown',
      updatedAt: data.updatedAt || data.publishedAt || 'Unknown',
      topicId: data.topicId || null,
      primaryKeyword: data.primaryKeyword || null,
      tags: data.tags || [],
    });
  }
  
  // Sort by publishedAt date, newest first
  return articles.sort((a, b) => {
    const dateA = new Date(a.publishedAt);
    const dateB = new Date(b.publishedAt);
    return dateB - dateA;
  });
}

/**
 * Generate the MDX content for the published index
 */
function generateIndexContent(articlesByCategory) {
  const now = new Date().toISOString().split('T')[0];
  const totalArticles = Object.values(articlesByCategory).flat().length;
  
  let content = `---
title: "Already Published Content"
description: "Auto-generated index of all published articles on Trade in Bharat. Check this before creating new content to avoid duplicates."
author: "Auto-generated"
generatedAt: "${now}"
---

# Already Published Content

> **This file is auto-generated.** Do not edit manually. It is regenerated on every build/dev run.
> 
> **Last generated**: ${now}
> 
> **Total articles**: ${totalArticles}

---

## How to Use This Index

Before creating any new article:

1. **Search this page** for your topic, title, or keyword
2. **Check the topicId** — each article has a unique identifier
3. **Check the primaryKeyword** — this is the target keyword from ARTICLE_TOPICS.md

If your topic already exists, **update the existing article** instead of creating a new one.

---

`;

  for (const category of categories) {
    const articles = articlesByCategory[category] || [];
    
    if (articles.length === 0) continue;
    
    const displayName = categoryDisplayNames[category];
    content += `## ${displayName}\n\n`;
    content += `| Title | Slug | Topic ID | Primary Keyword | Published | Updated |\n`;
    content += `|-------|------|----------|-----------------|-----------|--------|\n`;
    
    for (const article of articles) {
      const title = article.title.replace(/\|/g, '\\|');
      const topicId = article.topicId || '_not set_';
      const primaryKeyword = article.primaryKeyword || '_not set_';
      
      content += `| [${title}](/${category}/${article.slug}) | \`${article.slug}\` | \`${topicId}\` | ${primaryKeyword} | ${article.publishedAt} | ${article.updatedAt} |\n`;
    }
    
    content += `\n`;
  }

  // Add summary section with all unique identifiers for easy searching
  content += `---

## Quick Reference: All Identifiers

### All Topic IDs

`;

  const allArticles = Object.values(articlesByCategory).flat();
  const topicIds = allArticles
    .filter(a => a.topicId)
    .map(a => `\`${a.topicId}\``)
    .sort();
  
  if (topicIds.length > 0) {
    content += topicIds.join(', ') + '\n\n';
  } else {
    content += '_No topic IDs set yet._\n\n';
  }

  content += `### All Primary Keywords

`;

  const keywords = allArticles
    .filter(a => a.primaryKeyword)
    .map(a => `"${a.primaryKeyword}"`)
    .sort();
  
  if (keywords.length > 0) {
    content += keywords.join(', ') + '\n\n';
  } else {
    content += '_No primary keywords set yet._\n\n';
  }

  content += `### All Slugs

`;

  const slugs = allArticles
    .map(a => `\`${a.slug}\``)
    .sort();
  
  content += slugs.join(', ') + '\n';

  return content;
}

/**
 * Main function
 */
function main() {
  console.log('📚 Generating published content index...');
  
  const articlesByCategory = {};
  
  for (const category of categories) {
    const articles = getArticlesFromCategory(category);
    if (articles.length > 0) {
      articlesByCategory[category] = articles;
      console.log(`   ✓ ${categoryDisplayNames[category]}: ${articles.length} article(s)`);
    }
  }
  
  const totalArticles = Object.values(articlesByCategory).flat().length;
  
  if (totalArticles === 0) {
    console.log('   ⚠ No articles found.');
  }
  
  const indexContent = generateIndexContent(articlesByCategory);
  const outputPath = path.join(contentDir, 'ALREADY_PUBLISHED.mdx');
  
  fs.writeFileSync(outputPath, indexContent, 'utf8');
  
  console.log(`\n✅ Generated content/ALREADY_PUBLISHED.mdx (${totalArticles} articles)`);
}

main();
