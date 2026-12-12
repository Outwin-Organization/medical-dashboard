'use client';

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { mobileMenuVariants } from '@/lib/animations/navbar-animation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { LanguageSwitcher } from './language-switcher';
import { ModeToggle } from '@/components/shared/mode-toggle';
import { data } from '../../../../../public/data/data';

export function MobileMenu() {
  // Translations
  const t = useTranslations('nav');
  const { navigation_links } = data

  // State
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;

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
    <div className="lg:hidden">
      {/* Trigger Button */}
      <Button
        onClick={() => setIsOpen(true)}
        className="p-2 text-foreground"
        aria-label="Open menu"
        variant="ghost"
      >
        <Menu className="h-6 w-6" />
      </Button>

      {/* Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-100 flex h-screen flex-col bg-background"
          >
            <div>
              {/* Top bar: language, theme, close */}
              <div className="flex items-center justify-between border-b border-border p-3">
                <div className="flex items-center gap-1">
                  <LanguageSwitcher />
                  <ModeToggle />
                </div>
                <Button
                  onClick={() => setIsOpen(false)}
                  className="p-2 text-foreground"
                  aria-label="Close menu"
                  variant="ghost"
                >
                  <X className="h-6 w-6" />
                </Button>
              </div>

              {/* Links List */}
              <ul className="flex flex-col gap-4 px-6 py-6">
                {navigation_links.map((link) => {
                  const sectionId = link.pathname.replace('#', '');
                  const isActive = activeSection === sectionId;

                  return (
                    <li key={link.pathname}>
                      <a
                        href={link.pathname}
                        onClick={() => setIsOpen(false)}
                        className={cn(
                          'text-xl font-semibold transition-colors hover:text-primary block py-2',
                          isActive ? 'text-primary' : 'text-muted-foreground'
                        )}
                      >
                        {t(link.labelKey)}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
