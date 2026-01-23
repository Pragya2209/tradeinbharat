export const categories = ['learn', 'opportunities', 'policies', 'insights', 'views', 'videos'] as const;
export type Category = typeof categories[number];

// Category slug mapping (for URL to display name conversion)
export const categoryDisplayNames: Record<Category, string> = {
  learn: 'Learn',
  opportunities: 'Opportunities',
  policies: 'Policies',
  insights: 'Insights',
  views: 'Perspectives',
  videos: 'Videos',
};

export const siteConfig = {
  name: 'Trade in Bharat',
  tagline: 'Business & Trade Knowledge',
  description: 'India-first business, trade & policy knowledge media platform. The educational arm of Tradoi.',
  url: 'https://tradeinbharat.com',
  ogImage: 'https://tradeinbharat.com/og.jpg',
  
  tradoi: {
    url: 'https://tradoi.com',
    name: 'Tradoi',
  },
  
  social: {
    youtube: 'https://www.youtube.com/@tradeinbharat',
    twitter: 'https://twitter.com/tradeinbharat',
    linkedin: 'https://www.linkedin.com/company/tradeinbharat',
    instagram: 'https://www.instagram.com/tradeinbharat',
    facebook: 'https://www.facebook.com/tradeinbharat',
  },
  
  mainNav: [
    { title: 'Learn', href: '/learn', slug: 'learn' as Category },
    { title: 'Opportunities', href: '/opportunities', slug: 'opportunities' as Category },
    { title: 'Policies', href: '/policies', slug: 'policies' as Category },
    { title: 'Insights', href: '/insights', slug: 'insights' as Category },
    { title: 'Perspectives', href: '/views', slug: 'views' as Category },
    { title: 'Videos', href: '/videos', slug: 'videos' as Category },
  ],
  
  categoryMeta: {
    learn: {
      title: 'Learn',
      description: 'How-to guides, explainers, and educational content for Indian businesses.',
      color: '#0080C3',
    },
    opportunities: {
      title: 'Opportunities',
      description: 'Trade opportunities, FTAs, and market openings for Indian MSMEs.',
      color: '#16a34a',
    },
    policies: {
      title: 'Policies & Compliance',
      description: 'GST, taxes, regulations, and compliance guides for Indian businesses.',
      color: '#ea580c',
    },
    insights: {
      title: 'Insights',
      description: 'Trends, analysis, and future thinking for Indian trade and business.',
      color: '#6366f1',
    },
    views: {
      title: 'Perspectives',
      description: 'Expert viewpoints on economy, trade, and business in India.',
      color: '#C72C35',
    },
    videos: {
      title: 'Videos',
      description: 'Video tutorials, explainers, and podcasts from Trade in Bharat.',
      color: '#111111',
    },
  },
} as const;

export type SiteConfig = typeof siteConfig;
