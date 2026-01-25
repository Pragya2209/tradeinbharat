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

// Category metadata with colors matching CSS variables
export const categoryStyles: Record<Category, {
  color: string;
  lightBg: string;
  pillClass: string;
  pillSoftClass: string;
  sectionHeaderClass: string;
}> = {
  learn: {
    color: '#0066cc',
    lightBg: '#e8f4fd',
    pillClass: 'pill-learn',
    pillSoftClass: 'pill-soft-learn',
    sectionHeaderClass: 'section-header-learn',
  },
  opportunities: {
    color: '#0d7a3e',
    lightBg: '#e6f5ed',
    pillClass: 'pill-opportunities',
    pillSoftClass: 'pill-soft-opportunities',
    sectionHeaderClass: 'section-header-opportunities',
  },
  policies: {
    color: '#c65d00',
    lightBg: '#fff3e6',
    pillClass: 'pill-policies',
    pillSoftClass: 'pill-soft-policies',
    sectionHeaderClass: 'section-header-policies',
  },
  insights: {
    color: '#5a4a9e',
    lightBg: '#f0edfa',
    pillClass: 'pill-insights',
    pillSoftClass: 'pill-soft-insights',
    sectionHeaderClass: 'section-header-insights',
  },
  views: {
    color: '#c41e3a',
    lightBg: '#fce8ec',
    pillClass: 'pill-views',
    pillSoftClass: 'pill-soft-views',
    sectionHeaderClass: 'section-header-views',
  },
  videos: {
    color: '#1a1a1a',
    lightBg: '#f0f0f0',
    pillClass: 'pill-videos',
    pillSoftClass: 'pill-soft-videos',
    sectionHeaderClass: 'section-header-videos',
  },
};

// Featured/Essential guides slugs - curated most useful content
export const featuredGuides = [
  'how-to-get-iec-import-export-code',
  'what-is-udyam-registration',
  'how-to-find-hs-code',
  'bis-certification-for-products',
  'how-to-file-nil-gst-return',
] as const;

// Quick access topics for homepage
export const quickAccessTopics = [
  { label: 'IEC Registration', href: '/learn/how-to-get-iec-import-export-code' },
  { label: 'GST Returns', href: '/learn/how-to-file-nil-gst-return' },
  { label: 'MSME Registration', href: '/learn/what-is-udyam-registration' },
  { label: 'HS Codes', href: '/learn/how-to-find-hs-code' },
  { label: 'BIS Certification', href: '/learn/bis-certification-for-products' },
  { label: 'Startup India', href: '/policies/startup-india-registration' },
] as const;

// Official resources for trust section
export const officialResources = [
  { name: 'DGFT', description: 'Import Export Code & Trade', url: 'https://dgft.gov.in' },
  { name: 'GST Portal', description: 'GST Registration & Filing', url: 'https://gst.gov.in' },
  { name: 'Udyam Portal', description: 'MSME Registration', url: 'https://udyamregistration.gov.in' },
  { name: 'ICEGATE', description: 'Customs E-Filing', url: 'https://icegate.gov.in' },
  { name: 'Startup India', description: 'DPIIT Recognition', url: 'https://startupindia.gov.in' },
  { name: 'GeM Portal', description: 'Government Procurement', url: 'https://gem.gov.in' },
] as const;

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
      color: '#0066cc',
    },
    opportunities: {
      title: 'Opportunities',
      description: 'Trade opportunities, FTAs, and market openings for Indian MSMEs.',
      color: '#0d7a3e',
    },
    policies: {
      title: 'Policies & Compliance',
      description: 'GST, taxes, regulations, and compliance guides for Indian businesses.',
      color: '#c65d00',
    },
    insights: {
      title: 'Insights',
      description: 'Trends, analysis, and future thinking for Indian trade and business.',
      color: '#5a4a9e',
    },
    views: {
      title: 'Perspectives',
      description: 'Expert viewpoints on economy, trade, and business in India.',
      color: '#c41e3a',
    },
    videos: {
      title: 'Videos',
      description: 'Video tutorials, explainers, and podcasts from Trade in Bharat.',
      color: '#1a1a1a',
    },
  },
} as const;

export type SiteConfig = typeof siteConfig;
