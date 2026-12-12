'use client';

import { motion } from 'framer-motion';
import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import { SocialLink } from '../../../../../public/data/data.types';

// استيراد الأيقونات الحقيقية
import {
  FacebookIcon,
  XIcon,
  InstagramIcon,
  YoutubeIcon,
  LinkedinIcon
} from '@/components/shared/social-icons';
import { data } from '../../../../../public/data/data';

const iconMap: Record<string, React.ComponentType> = {
  Facebook: FacebookIcon,
  X: XIcon,
  Instagram: InstagramIcon,
  YouTube: YoutubeIcon,
  LinkedIn: LinkedinIcon,
};

export function FooterSocial() {
  const t = useTranslations('footer.social');

  const { social_links } = data.footer;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="flex items-center gap-2"
    >
      <span className="sr-only">{t('followUs')}</span>
      {social_links.map((link: SocialLink) => {
        const IconComponent = iconMap[link.iconName];

        return (
          <Link
            key={link.label}
            href={link.href as '#'}
            aria-label={link.label}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-border bg-muted text-muted-foreground transition-all duration-200 hover:border-sidebar-primary hover:bg-sidebar-primary hover:text-white hover:scale-105 [&_svg]:h-3.5 [&_svg]:w-3.5"
          >
            {/* ريندر للأيقونة لو موجودة في الماب */}
            {IconComponent ? <IconComponent /> : null}
          </Link>
        );
      })}
    </motion.div>
  );
}