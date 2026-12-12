import Footer from '@/components/layout/footer/footer';
import Navbar from '@/components/layout/navbar/navbar';
import { FloatingCTA } from '@/components/shared/floating-cta';
import { ScrollReveal } from '@/components/shared/scroll-reveal';
export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
        {children}
      <FloatingCTA />
      <ScrollReveal once={true}>
        <Footer />
      </ScrollReveal>
    </>
  );
}