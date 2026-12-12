'use client';

import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { FooterSocial } from './footer-social';

export function FooterBottom() {
  const t = useTranslations('footer.bottom');
  const year = new Date().getFullYear();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="mt-4 flex flex-col items-center justify-between gap-3 border-t border-border pt-3 sm:flex-row"
    >
      {/* Copyright */}
      <p className="text-xs text-muted-foreground">
        {t.rich('copyright', { 
          year,
          brand: (chunks: ReactNode) => (
            <a
              href="https://outwinads.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline font-bold"
            >
              {chunks}
            </a>
          )
        })}
      </p>

      {/* Social Icons */}
      <FooterSocial />
    </motion.div>
  );
}