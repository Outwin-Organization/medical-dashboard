'use client';
import { HelpCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { heroContainer, heroDivider, heroFadeUp, heroIcon } from '@/lib/animations/faq-animation';


export default function FAQHero() {
  // Translations
  const t = useTranslations('faq.hero');

  return (
    <section className="from-sidebar-primary via-background to-muted relative overflow-hidden bg-linear-to-br py-16 sm:py-24">
      {/* Decorative blobs */}
      <div className="bg-muted absolute -top-20 -left-20 h-72 w-72 rounded-full opacity-60 blur-3xl" />
      <div className="bg-secondary absolute -right-20 -bottom-20 h-72 w-72 rounded-full opacity-60 blur-3xl" />

      <motion.div
        variants={heroContainer}
        initial="hidden"
        animate="show"
        className="relative container mx-auto px-4 text-center"
      >
        {/* Icon */}
        <motion.div
          variants={heroIcon}
          whileHover={{ scale: 1.1, rotate: 5 }}
          className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary shadow-lg ring-4 ring-secondary sm:h-20 sm:w-20"
        >
          <HelpCircle className="text-sidebar-primary h-8 w-8 sm:h-10 sm:w-10" />
        </motion.div>

        {/* Badge */}
        <motion.span
          variants={heroFadeUp}
          className="bg-secondary text-secondary-foreground border-border mb-4 inline-block rounded-full border px-4 py-1 text-xs font-semibold tracking-widest uppercase"
        >
          {t('badge')}
        </motion.span>

        {/* Title */}
        <motion.h1
          variants={heroFadeUp}
          className="text-foreground mb-4 text-2xl font-bold capitalize sm:text-4xl lg:text-5xl"
        >
          {t('title')}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={heroFadeUp}
          className="text-muted-foreground mx-auto max-w-xl text-base sm:text-lg"
        >
          {t('subtitle')}
        </motion.p>

        {/* Divider */}
        <motion.div
          variants={heroDivider}
          className="from-primary to-accent-foreground mx-auto mt-8 h-1 rounded-full bg-linear-to-r"
        />
      </motion.div>
    </section>
  );
}
