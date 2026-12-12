'use client';

import { motion } from 'framer-motion';
import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import { data } from '../../../../../public/data/data';

export function FooterLinks() {
  const t = useTranslations('footer.links');
  const tNav = useTranslations('nav');

  const { navigation_links, footer } = data

  return (
    <div className="grid grid-cols-2 gap-5 sm:gap-6">
      {/* Quick Links */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-foreground">
          {t('quickLinksTitle')}
        </h3>
        <ul className="space-y-1.5">
          {navigation_links.map((link) => (
            <li key={link.pathname}>
              <Link
                href={link.pathname as '/'}
                className="text-xs text-muted-foreground transition-colors hover:text-sidebar-primary"
              >
                {tNav(link.labelKey as 'home')}
              </Link>
            </li>
          ))}
        </ul>
      </motion.div>

      {/* Legal Links */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-foreground">
          {t('legalTitle')}
        </h3>
        <ul className="space-y-1.5">
          {footer.legalLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-xs text-muted-foreground transition-colors hover:text-sidebar-primary"
              >
                {t(link.labelKey)}
              </Link>
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}
