'use client';
import { useTranslations } from 'next-intl';
import HeroTitle from './_components/hero-title';
import HeroCTA from './_components/hero-CTA';
import HeroImg from './_components/hero-img';
import HeroMainBg from './_components/hero-main-bg';
import HeroImgBg from './_components/hero-img-bg';
import { data } from '../../../../../../public/data/data';

export default function Hero() {
  const t = useTranslations('doctor');
  const h = useTranslations('hero');
  const { img } = data.doctor;
  return (
    <section className="from-background via-primary/5 to-background border-border/40 relative flex min-h-[95vh] w-full justify-center overflow-hidden border-b bg-gradient-to-tr pt-32 pb-16">
      <HeroMainBg />
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="bg-brand-action/10 absolute start-[-15%] top-[-15%] h-[50%] w-[50%] rounded-full blur-[120px]" />
        <div className="bg-interactive-primary/10 absolute end-[-15%] bottom-[-15%] h-[50%] w-[50%] rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 container mx-auto px-4 xl:px-20">
        <div className="grid h-full grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-12">
          <div className="order-2 flex flex-col items-center space-y-6 text-center sm:space-y-8 lg:order-1 lg:items-start lg:text-start">
            <HeroTitle
              name={t('name')}
              title={t('title')}
              description={t('description')}
            />
            <HeroCTA
              primary={h('cta.primary')}
              secondary={h('cta.secondary')}
            />
          </div>

          <div className="relative order-1 hidden h-full w-full justify-center px-4 sm:px-0 lg:order-2 lg:flex lg:justify-end">
            <HeroImg src={img || '/assets/images/doctor.png'} />
            <HeroImgBg />
          </div>
        </div>
      </div>
    </section>
  );
}
