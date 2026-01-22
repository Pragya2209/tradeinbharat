export const categories = ['learn', 'opportunities', 'policies', 'insights', 'perspectives', 'videos'] as const;
export type Category = typeof categories[number];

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
    { title: 'Learn', href: '/learn' },
    { title: 'Opportunities', href: '/opportunities' },
    { title: 'Policies', href: '/policies' },
    { title: 'Insights', href: '/insights' },
    { title: 'Perspectives', href: '/perspectives' },
    { title: 'Videos', href: '/videos' },
  ],
  
  categoryMeta: {
    learn: {
      title: 'Learn',
      description: 'How-to guides, explainers, and educational content for Indian businesses.',
    },
    opportunities: {
      title: 'Opportunities',
      description: 'Trade opportunities, FTAs, and market openings for Indian MSMEs.',
    },
    policies: {
      title: 'Policies & Compliance',
      description: 'GST, taxes, regulations, and compliance guides for Indian businesses.',
    },
    insights: {
      title: 'Insights',
      description: 'Trends, analysis, and future thinking for Indian trade and business.',
    },
    perspectives: {
      title: 'Perspectives',
      description: 'Expert viewpoints on economy, trade, and business in India.',
    },
    videos: {
      title: 'Videos',
      description: 'Video tutorials, explainers, and podcasts from Trade in Bharat.',
    },
  },
} as const;

export type SiteConfig = typeof siteConfig;
