#!/usr/bin/env node

/**
 * Content Validation Script
 * 
 * Validates that no duplicate content exists across all articles.
 * Checks for duplicate: slug, title, topicId, primaryKeyword
 * 
 * Fails the build if any duplicates are found.
 * Runs automatically in prebuild to block duplicates on Vercel.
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

/**
 * Collect all articles with their metadata
 */
function collectAllArticles() {
  const articles = [];
  
  for (const category of categories) {
    const categoryPath = path.join(contentDir, category);
    
    if (!fs.existsSync(categoryPath)) continue;
    
    const files = fs.readdirSync(categoryPath);
    
    for (const file of files) {
      if (!file.endsWith('.mdx') && !file.endsWith('.md')) continue;
      
      const filePath = path.join(categoryPath, file);
      const relativePath = `content/${category}/${file}`;
      const fileContents = fs.readFileSync(filePath, 'utf8');
      const { data } = matter(fileContents);
      
      const slug = file.replace(/\.(mdx|md)$/, '');
      
      articles.push({
        file: relativePath,
        slug,
        category,
        title: data.title || null,
        topicId: data.topicId || null,
        primaryKeyword: data.primaryKeyword || null,
      });
    }
  }
  
  return articles;
}

/**
 * Find duplicates in a specific field
 */
function findDuplicates(articles, field) {
  const seen = new Map();
  const duplicates = [];
  
  for (const article of articles) {
    const value = article[field];
    
    // Skip null/undefined values
    if (!value) continue;
    
    // Normalize for comparison (lowercase, trim)
    const normalizedValue = typeof value === 'string' 
      ? value.toLowerCase().trim() 
      : value;
    
    if (seen.has(normalizedValue)) {
      duplicates.push({
        value: article[field],
        files: [seen.get(normalizedValue).file, article.file],
      });
    } else {
      seen.set(normalizedValue, article);
    }
  }
  
  return duplicates;
}

/**
 * Check for missing required fields
 */
function findMissingFields(articles) {
  const warnings = [];
  
  for (const article of articles) {
    if (!article.topicId) {
      warnings.push({
        file: article.file,
        field: 'topicId',
        message: 'Missing required field: topicId',
      });
    }
    
    if (!article.primaryKeyword) {
      warnings.push({
        file: article.file,
        field: 'primaryKeyword',
        message: 'Missing required field: primaryKeyword',
      });
    }
  }
  
  return warnings;
}

/**
 * Main validation function
 */
function main() {
  console.log('🔍 Validating content for duplicates...\n');
  
  const articles = collectAllArticles();
  console.log(`   Found ${articles.length} article(s) to validate\n`);
  
  let hasErrors = false;
  let hasWarnings = false;
  
  // Check for duplicate slugs
  const slugDuplicates = findDuplicates(articles, 'slug');
  if (slugDuplicates.length > 0) {
    hasErrors = true;
    console.log('❌ DUPLICATE SLUGS FOUND:');
    for (const dup of slugDuplicates) {
      console.log(`   Slug: "${dup.value}"`);
      console.log(`   Files: ${dup.files.join(', ')}\n`);
    }
  }
  
  // Check for duplicate titles
  const titleDuplicates = findDuplicates(articles, 'title');
  if (titleDuplicates.length > 0) {
    hasErrors = true;
    console.log('❌ DUPLICATE TITLES FOUND:');
    for (const dup of titleDuplicates) {
      console.log(`   Title: "${dup.value}"`);
      console.log(`   Files: ${dup.files.join(', ')}\n`);
    }
  }
  
  // Check for duplicate topicIds
  const topicIdDuplicates = findDuplicates(articles, 'topicId');
  if (topicIdDuplicates.length > 0) {
    hasErrors = true;
    console.log('❌ DUPLICATE TOPIC IDs FOUND:');
    for (const dup of topicIdDuplicates) {
      console.log(`   Topic ID: "${dup.value}"`);
      console.log(`   Files: ${dup.files.join(', ')}\n`);
    }
  }
  
  // Check for duplicate primaryKeywords
  const keywordDuplicates = findDuplicates(articles, 'primaryKeyword');
  if (keywordDuplicates.length > 0) {
    hasErrors = true;
    console.log('❌ DUPLICATE PRIMARY KEYWORDS FOUND:');
    for (const dup of keywordDuplicates) {
      console.log(`   Keyword: "${dup.value}"`);
      console.log(`   Files: ${dup.files.join(', ')}\n`);
    }
  }
  
  // Check for missing required fields (warnings, not errors for now)
  const missingFields = findMissingFields(articles);
  if (missingFields.length > 0) {
    hasWarnings = true;
    console.log('⚠️  MISSING REQUIRED FIELDS:');
    for (const warning of missingFields) {
      console.log(`   ${warning.file}: ${warning.message}`);
    }
    console.log('');
  }
  
  // Summary
  if (hasErrors) {
    console.log('═══════════════════════════════════════════════════════════');
    console.log('❌ VALIDATION FAILED: Duplicate content detected!');
    console.log('');
    console.log('   Each article must have unique: slug, title, topicId, primaryKeyword');
    console.log('   Fix the duplicates above before building.');
    console.log('═══════════════════════════════════════════════════════════');
    process.exit(1);
  }
  
  if (hasWarnings) {
    console.log('⚠️  Validation passed with warnings.');
    console.log('   Consider adding missing topicId and primaryKeyword fields.\n');
  }
  
  console.log('✅ Content validation passed! No duplicates found.\n');
}

main();
