import Link from 'next/link';
import { Category, categoryColors } from '@/lib/config';
import { getCategoryDisplayName, cn } from '@/lib/utils';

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
  const displayName = getCategoryDisplayName(category);
  const colorClass = categoryColors[category];
  
  const baseClasses = cn(
    'inline-block font-semibold uppercase tracking-wider rounded',
    colorClass,
    size === 'sm' ? 'text-xs px-2 py-1' : 'text-sm px-3 py-1.5'
  );

  if (linked) {
    return (
      <Link href={`/${category}`} className={cn(baseClasses, 'hover:opacity-80 transition-opacity')}>
        {displayName}
      </Link>
    );
  }

  return <span className={baseClasses}>{displayName}</span>;
}
