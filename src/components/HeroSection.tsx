import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface HeroSectionProps {
  backgroundImage: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
  className?: string;
  size?: 'default' | 'large' | 'small';
}

export function HeroSection({
  backgroundImage,
  title,
  subtitle,
  children,
  className,
  size = 'default',
}: HeroSectionProps) {
  const heightClasses = {
    small: 'min-h-[40vh]',
    default: 'min-h-[60vh]',
    large: 'min-h-[85vh]',
  };

  return (
    <section
      className={cn(
        'relative flex items-center justify-center',
        heightClasses[size],
        className
      )}
    >
      <img
        src={backgroundImage}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 hero-overlay" />

      {/* Content */}
      <div className="relative z-10 container-max mx-auto px-4 md:px-8 text-center">
        <h1 className="text-primary-foreground mb-4 animate-fade-in-up text-balance max-w-4xl mx-auto">
          {title}
        </h1>
        {subtitle && (
          <p className="text-xl md:text-2xl text-primary-foreground/90 font-light animate-fade-in-delay-1 max-w-2xl mx-auto">
            {subtitle}
          </p>
        )}
        {children && (
          <div className="mt-8 animate-fade-in-delay-2">{children}</div>
        )}
      </div>
    </section>
  );
}
