/**
 * Shared Type Definitions
 * 
 * This file contains type definitions that are shared between
 * server-side code (content.ts) and client-side components.
 */

import { Category } from './config';

/**
 * Article interface - represents a content article
 */
export interface Article {
  slug: string;
  category: Category;
  title: string;
  description: string;
  author: string;
  publishedAt: string;
  updatedAt: string;
  tags: string[];
  readingTime: string;
  youtubeId?: string;
  content: string;
  featured?: boolean;
  featuredImage?: string;
  featuredImageAlt?: string;
}

/**
 * Table of Contents Item
 */
export interface TOCItem {
  id: string;
  text: string;
  level: number;
}

/**
 * Ad Position Types
 */
export type AdPosition = 
  | 'sidebar-medium' 
  | 'sidebar-large' 
  | 'mid-article' 
  | 'end-article' 
  | 'leaderboard';
