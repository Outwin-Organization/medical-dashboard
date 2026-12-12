import { cn } from '@/lib/utils';

interface SectionHeaderProps {
  badge?: string;
  title: string | React.ReactNode;
  subtitle?: string;
  description?: string;
  theme?: 'dark' | 'light';
  as?: 'h1' | 'h2';
  className?: string;
}

export default function SectionHeader({
  title,
  subtitle,
  description,
  theme = 'light',
  as: Tag = 'h2',
  className,
}: SectionHeaderProps) {
  const isDark = theme === 'dark';

  const subtitleColor = isDark ? 'text-foreground/90' : 'text-foreground/80';
  const descriptionColor = isDark ? 'text-foreground/70' : 'text-foreground/70';

  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center space-y-3 text-center',
        className,
      )}
    >
      <Tag
        className={cn(
          'text-foreground text-3xl font-extrabold sm:text-4xl md:text-5xl',
        )}
      >
        {title}
      </Tag>

      {subtitle && (
        <p
          className={cn(
            'mt-2 max-w-xl text-base font-medium sm:text-lg',
            subtitleColor,
          )}
        >
          {subtitle}
        </p>
      )}

      {/* Description */}
      {description && (
        <p
          className={cn(
            'max-w-xl px-4 text-center text-sm font-medium',
            descriptionColor,
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
