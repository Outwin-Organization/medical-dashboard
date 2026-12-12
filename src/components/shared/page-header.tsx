import React from 'react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  badge?: string;
}

export default function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <section className="from-brand-action/20 via-interactive-primary/10 to-background border-border/40 relative overflow-hidden border-b bg-gradient-to-br pt-32 pb-16 lg:pt-40 lg:pb-24">
      {/* Gradient orbs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="bg-brand-action absolute start-0 top-0 h-[500px] w-[500px] -translate-x-1/3 -translate-y-1/3 rounded-full opacity-20 blur-[160px]" />
        <div className="bg-interactive-primary absolute end-0 bottom-0 h-[400px] w-[400px] translate-x-1/3 translate-y-1/3 rounded-full opacity-10 blur-[160px]" />
      </div>

      {/* Grid pattern overlay */}
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-[0.04]" />

      <div className="relative z-10 container mx-auto px-4 text-center">
        {/* Heading */}
        <h1 className="text-foreground mx-auto mb-6 max-w-4xl text-4xl leading-tight font-extrabold drop-shadow-sm sm:text-5xl md:text-6xl">
          {title}
        </h1>

        {/* Subtitle */}
        {subtitle && (
          <p className="text-muted-foreground mx-auto max-w-2xl text-lg leading-relaxed font-medium sm:text-xl">
            {subtitle}
          </p>
        )}

        {/* Divider */}
        <div className="from-brand-action to-interactive-primary mx-auto mt-12 h-1.5 w-24 rounded-full bg-gradient-to-r opacity-80" />
      </div>
    </section>
  );
}
