'use client';

import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';
import { data } from '../../../../../public/data/data';
import { useEffect, useState } from 'react';

export function DesktopMenu() {
  // Translations
  const t = useTranslations('nav');
  const { navigation_links } = data;
  
  // State for active section
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200; // offset for nav bar

      // Special case for top of page
      if (window.scrollY < 100) {
        setActiveSection('home');
        return;
      }

      for (const link of navigation_links) {
        const sectionId = link.pathname.replace('#', '');
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [navigation_links]);

  return (
    <ul className="hidden lg:flex items-center gap-6">
      {navigation_links.map((link) => {
        const sectionId = link.pathname.replace('#', '');
        const isActive = activeSection === sectionId;

        return (
          <li key={link.pathname} className="relative py-2">
            <a
              href={link.pathname}
              className={cn(
                'text-[15px] font-medium transition-all duration-200 relative',
                isActive
                  ? 'text-primary font-semibold'
                  : 'text-foreground/70 hover:text-primary'
              )}
            >
              {t(link.labelKey)}
              {isActive && (
                <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-primary rounded-full" />
              )}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
