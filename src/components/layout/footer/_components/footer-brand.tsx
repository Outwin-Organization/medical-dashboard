'use client';

import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import Image from 'next/image';

export function FooterBrand() {
  const t = useTranslations('footer.brand');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="flex flex-col gap-2"
    >
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2 w-fit group">
        <Image
          src="/assets/images/logo.png"
          alt="Logo"
          width={96}
          height={32}
          className="h-7 w-auto object-contain"
        />
      </Link>

      {/* Tagline */}
      <p className="max-w-xs text-xs leading-relaxed text-muted-foreground">
        {t('tagline')}
      </p>
    </motion.div>
  );
}
