'use client';
import { MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { contactButton, contactContainer, contactFadeUp, contactIcon } from '@/lib/animations/faq-animation';

export default function FAQContact() {
  // Translations
  const t = useTranslations('faq.contact');

  return (
    <section className="from-muted via-background to-sidebar-primary relative overflow-hidden bg-linear-to-br py-14 sm:py-20">
      {/* Decorative blobs */}
      <div className="bg-muted absolute -top-20 -left-20 h-72 w-72 rounded-full opacity-60 blur-3xl" />
      <div className="bg-secondary absolute -right-20 -bottom-20 h-72 w-72 rounded-full opacity-60 blur-3xl" />

      <motion.div
        variants={contactContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="relative container mx-auto px-4 text-center"
      >
        {/* Icon */}
        <motion.div
          variants={contactIcon}
          whileHover={{ scale: 1.1, rotate: 5 }}
          className="bg-sidebar-primary ring-sidebar-primary mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl shadow-lg ring-4"
        >
          <MessageCircle className="h-7 w-7 text-white" />
        </motion.div>

        {/* Title */}
        <motion.h2
          variants={contactFadeUp}
          className="text-foreground mb-3 text-2xl font-bold sm:text-3xl"
        >
          {t('title')}
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          variants={contactFadeUp}
          className="text-muted-foreground mx-auto mb-8 max-w-md text-sm sm:text-base"
        >
          {t('subtitle')}
        </motion.p>

        {/* Button */}
        <motion.div
          variants={contactButton}
          whileHover={{ scale: 1.05 }}
        >
          <Button
            asChild
            className="bg-sidebar-primary h-12 rounded-full px-8 font-semibold text-white shadow-md"
          >
            <Link href="/contact">{t('button')}</Link>
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}
