'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { data } from '../../../../../public/data/data';

export function FooterContact() {
  const t = useTranslations('footer.contact');
  const { contactItems } = data.footer

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-foreground">
        {t('title')}
      </h3>
      <ul className="space-y-2">
        {contactItems.map(({ icon: Icon, label, href }) => {
          const isExternal =
            href.startsWith('http') ||
            href.startsWith('tel:') ||
            href.startsWith('mailto:');
          const className =
            'group flex items-start gap-2 text-xs text-muted-foreground transition-colors hover:text-sidebar-primary';

          return (
            <li key={label}>
              {isExternal ? (
                <a
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className={className}
                >
                  <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sidebar-primary" />
                  <span>{t(label)}</span>
                </a>
              ) : (
                <Link href={href} className={className}>
                  <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sidebar-primary" />
                  <span>{t(label)}</span>
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </motion.div>
  );
}