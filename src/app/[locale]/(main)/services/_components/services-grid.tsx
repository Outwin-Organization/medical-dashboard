import { getTranslations } from 'next-intl/server';
import { ServiceCard } from '@/components/shared/cards/service-card';
import { ScrollReveal } from '@/components/shared/scroll-reveal';
import { data } from '../../../../../../public/data/data';

export default async function ServicesGrid() {
  const t = await getTranslations('services');
  const tItems = await getTranslations('services.items');
  const { services } = data;

  const servicesData = await Promise.all(
    services.map(async (service, index) => ({
      ...service,
      title: tItems(`${service.id}.title` as any),
      description: tItems(`${service.id}.description` as any),
      index,
      features: [t('feature-1'), t('feature-2')]
    }))
  );

  return (
    <section className="relative pt-15 pb-24 bg-slate-50/50 dark:bg-slate-950/20 overflow-hidden">
      {/* Decorative background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 inset-s-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px] opacity-40" />
        <div className="absolute bottom-10 inset-e-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-[120px] opacity-40" />
      </div>

      <div className="container mx-auto px-4 relative z-10">

        {/* Services Grid */}
        <div className="grid grid-cols-1 items-stretch md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service) => (
            <ScrollReveal
              key={service.id}
              delay={service.index * 0.1}
              yOffset={36}
              className="h-full"
            >
              <div className="h-full min-h-0 flex-1">
              <ServiceCard
                id={service.id}
                title={service.title}
                description={service.description}
                icon={service.icon.name || 'Stethoscope'}
                index={service.index}
                features={service.features}
              />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
