import { remark } from 'remark';
import html from 'remark-html';
import remarkGfm from 'remark-gfm';

/**
 * Generate a URL-friendly slug from text
 */
function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/-+/g, '-') // Replace multiple hyphens with single
    .substring(0, 100); // Limit length
}

/**
 * Add IDs to heading elements for TOC anchor links
 */
function addHeadingIds(htmlContent: string): string {
  const headingRegex = /<(h[2-4])([^>]*)>([^<]+)<\/h[2-4]>/gi;
  const usedIds = new Set<string>();
  
  return htmlContent.replace(headingRegex, (match, tag, attrs, content) => {
    // Check if id already exists
    if (attrs.includes('id=')) {
      return match;
    }
    
    // Generate unique ID
    let baseId = slugify(content);
    let id = baseId;
    let counter = 1;
    
    // Ensure uniqueness
    while (usedIds.has(id)) {
      id = `${baseId}-${counter}`;
      counter++;
    }
    usedIds.add(id);
    
    return `<${tag}${attrs} id="${id}">${content}</${tag}>`;
  });
}

/**
 * Convert markdown content to HTML
 * 
 * Features:
 * - GitHub Flavored Markdown (tables, strikethrough, etc.)
 * - Auto-generated heading IDs for TOC anchor links
 * - Safe HTML output (no sanitization needed for trusted content)
 */
export async function markdownToHtml(markdown: string): Promise<string> {
  const result = await remark()
    .use(remarkGfm)
    .use(html, { sanitize: false })
    .process(markdown);
  
  // Add IDs to headings for TOC navigation
  const htmlWithIds = addHeadingIds(result.toString());
  
  return htmlWithIds;
}

/**
 * Extract headings from markdown content (for server-side TOC generation)
 */
export function extractHeadingsFromMarkdown(markdown: string): Array<{
  level: number;
  text: string;
  id: string;
}> {
  const headingRegex = /^(#{2,4})\s+(.+)$/gm;
  const headings: Array<{ level: number; text: string; id: string }> = [];
  const usedIds = new Set<string>();
  
  let match;
  while ((match = headingRegex.exec(markdown)) !== null) {
    const level = match[1].length;
    const text = match[2].trim();
    
    // Skip TOC section
    if (text.toLowerCase().includes('table of contents')) continue;
    
    // Generate unique ID
    let baseId = slugify(text);
    let id = baseId;
    let counter = 1;
    
    while (usedIds.has(id)) {
      id = `${baseId}-${counter}`;
      counter++;
    }
    usedIds.add(id);
    
    headings.push({ level, text, id });
  }
  
  return headings;
}
