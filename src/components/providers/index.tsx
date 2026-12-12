import { NextIntlClientProvider } from 'next-intl';
import { Toaster } from '../ui/sonner';

import { ThemeProvider } from '../theme-provider';

type Props = {
  children: React.ReactNode;
  locale: string;
};

export default async function RootLayout({ children }: Props) {
  return (
    <NextIntlClientProvider>
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
        <Toaster />
        {children}
      </ThemeProvider>
    </NextIntlClientProvider>
  );
}