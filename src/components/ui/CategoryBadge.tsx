import Link from 'next/link';
import { Category, categoryDisplayNames, siteConfig } from '@/lib/config';

interface CategoryBadgeProps {
  category: Category;
  linked?: boolean;
  size?: 'sm' | 'md';
}

export default function CategoryBadge({ 
  category, 
  linked = true,
  size = 'sm' 
}: CategoryBadgeProps) {
  const displayName = categoryDisplayNames[category] || category;
  const categoryMeta = siteConfig.categoryMeta[category];
  const color = categoryMeta?.color || '#C72C35';
  
  const sizeClasses = size === 'sm' 
    ? 'text-[11px] px-2 py-0.5' 
    : 'text-xs px-3 py-1';
  
  const baseClasses = `inline-block font-bold uppercase tracking-wider ${sizeClasses}`;
  const style = { color };

  if (linked) {
    // Get the correct href for the category
    const href = category === 'views' ? '/views' : `/${category}`;
    return (
      <Link 
        href={href} 
        className={`${baseClasses} hover:opacity-70 transition-opacity`}
        style={style}
      >
        {displayName}
      </Link>
    );
  }

  return (
    <span className={baseClasses} style={style}>
      {displayName}
    </span>
  );
}
