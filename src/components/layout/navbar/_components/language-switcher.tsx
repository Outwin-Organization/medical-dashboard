'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import { Globe } from 'lucide-react';

export function LanguageSwitcher() {
  // Hooks
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  // Function
  const toggleLanguage = () => {
    const nextLocale = locale === 'en' ? 'ar' : 'en';
    router.replace(pathname, { locale: nextLocale });
  };

  return (
    <Button
      type="button"
      aria-label="Change Langueage"
      variant="ghost"
      size="icon"
      onClick={toggleLanguage}
      className="text-foreground hover:text-primary transition-colors rounded-full hover:bg-primary/10 shrink-0"
    >
      <Globe className="h-5 w-5" />
      <span className="sr-only">Toggle language</span>
    </Button>
  );
}
