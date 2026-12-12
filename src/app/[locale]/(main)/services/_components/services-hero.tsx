import { getTranslations } from 'next-intl/server';

export default async function ServicesHero() {
  const t = await getTranslations('services');

  return (
    <section
      className="relative pt-24 bg-gradient-to-br from-brand-action/30 via-interactive-primary/20 to-background overflow-hidden"
    >
      {/* Gradient orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 start-0 w-[500px] h-[500px] bg-brand-action rounded-full blur-[160px] opacity-20 -translate-x-1/3 -translate-y-1/3"
        />
        <div
          className="absolute bottom-0 end-0 w-[400px] h-[400px] bg-interactive-primary rounded-full blur-[160px] opacity-10 translate-x-1/3 translate-y-1/3"
        />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.04] bg-grid-pattern"
      />

      <div className="container mx-auto px-4 relative z-10 text-center">

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-primary mb-6 leading-tight max-w-4xl mx-auto drop-shadow-sm">
          {t('page-title')}
        </h1>

        {/* Subtitle */}
        <p
          className="text-lg sm:text-xl text-text-muted max-w-2xl mx-auto leading-relaxed"
        >
          {t('page-subtitle')}
        </p>

        {/* Divider */}
        <div
          className="mt-12 mx-auto w-20 h-1 rounded-full bg-border"
        />
      </div>
    </section>
  );
}
