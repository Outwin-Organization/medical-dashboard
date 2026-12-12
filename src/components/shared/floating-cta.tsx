'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { useTranslations } from 'next-intl';
import { getWhatsAppHref } from '@/lib/site-contact';

export function FloatingCTA() {
  const t = useTranslations('common');
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Show CTA after a short delay or scroll to not be intrusive immediately
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    // Initial check and event listener
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const whatsappUrl = getWhatsAppHref(
    t('whatsappMessage') || 'Hello, I would like to inquire about your services.',
  );

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.5 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.5 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          className="fixed bottom-6 right-6 z-50 ltr:right-6 rtl:left-6 rtl:right-auto md:bottom-8 md:ltr:right-8 md:rtl:left-8"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="relative flex items-center">
            <AnimatePresence>
              {isHovered && (
                <motion.div
                  initial={{ opacity: 0, x: 20, scale: 0.8 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 20, scale: 0.8 }}
                  className="absolute ltr:right-full rtl:left-full mx-4 whitespace-nowrap bg-white dark:bg-slate-800 text-foreground px-4 py-2 rounded-full shadow-lg text-sm font-medium border border-border hidden md:block"
                >
                  {t('contactUs') || 'Contact Us'}
                  {/* Decorative triangle pointer */}
                  <div className="absolute top-1/2 -translate-y-1/2 ltr:-right-1.5 rtl:-left-1.5 w-3 h-3 bg-white dark:bg-slate-800 border-r border-b border-border rotate-[-45deg] ltr:rotate-[-45deg] rtl:rotate-[135deg] hidden md:block" />
                </motion.div>
              )}
            </AnimatePresence>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex h-14 w-14 md:h-16 md:w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30 transition-all hover:bg-[#20bd5a] hover:shadow-[#25D366]/50 focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2 dark:focus:ring-offset-slate-950"
              aria-label={t('contactUs') || 'Contact Us via WhatsApp'}
            >
              {/* Ping animation effect */}
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-30 group-hover:hidden" />
              
              <FaWhatsapp className="h-7 w-7 md:h-8 md:w-8 transition-transform group-hover:scale-110" />
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
