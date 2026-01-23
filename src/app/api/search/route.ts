import { NextRequest, NextResponse } from 'next/server';
import { searchArticles } from '@/lib/content';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const query = searchParams.get('q');

  if (!query || query.length < 2) {
    return NextResponse.json({ results: [] });
  }

  try {
    const articles = searchArticles(query);
    
    // Return only the fields needed for search results
    const results = articles.map(article => ({
      slug: article.slug,
      category: article.category,
      title: article.title,
      description: article.description,
    }));

    return NextResponse.json({ results });
  } catch (error) {
    console.error('Search error:', error);
    return NextResponse.json({ results: [], error: 'Search failed' }, { status: 500 });
  }
}
