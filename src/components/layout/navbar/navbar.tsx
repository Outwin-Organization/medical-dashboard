'use client';
import { DesktopMenu } from './_components/desktop-menu';
import { MobileMenu } from './_components/mobile-menu';
import { Link } from '@/i18n/navigation';
import { LanguageSwitcher } from './_components/language-switcher';
import { useTranslations } from 'next-intl';
import { ModeToggle } from '@/components/shared/mode-toggle';
import Image from 'next/image';

export default function Navbar() {
  return (
    <header className="pointer-events-none fixed top-4 z-50 w-full px-4 xl:px-20">
      <div className="border-border/50 bg-background/70 hover:border-primary/20 pointer-events-auto container mx-auto flex items-center justify-between rounded-full border px-5 py-2.5 shadow-lg backdrop-blur-md transition-all duration-300 hover:shadow-xl">
        {/* Left: Logo Section */}
        <div className="flex items-center">
          <Link
            href="/"
            className="flex items-center gap-2 transition-opacity hover:opacity-90"
          >
            <Image
              src="/assets/images/logo.png"
              alt="Logo"
              width={120}
              height={40}
              className="h-8 w-auto object-contain"
              priority
            />
          </Link>
        </div>

        {/* Center: Desktop Navigation Menu */}
        <nav className="bg-secondary/5 border-border/30 mx-8 hidden flex-1 items-center justify-center rounded-full border px-6 py-1.5 lg:flex">
          <DesktopMenu />
        </nav>

        {/* Right: Actions & CTA Section */}
        <div className="flex items-center gap-3">
          <div className="bg-secondary/5 border-border/30 hidden items-center gap-3 rounded-full border p-1 lg:flex">
            <ModeToggle />
            <LanguageSwitcher />
          </div>

          {/* Mobile Navigation Trigger */}
          <div className="bg-secondary/5 border-border/30 flex items-center rounded-full border p-1 lg:hidden">
            <MobileMenu />
          </div>
        </div>
      </div>
    </header>
  );
}
