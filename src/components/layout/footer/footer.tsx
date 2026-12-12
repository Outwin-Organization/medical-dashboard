import { FooterBrand } from './_components/footer-brand';
import { FooterLinks } from './_components/footer-links';
import { FooterContact } from './_components/footer-contact';
import { FooterBottom } from './_components/footer-bottom';

export default function Footer() {
  return (
    <footer className="bg-secondary/5 text-foreground border-t border-border/50">
      {/* Top accent line */}
      <div className="h-0.5 w-full bg-linear-to-r from-primary/50 via-secondary/50 to-transparent" />

      <div className="container mx-auto px-4 py-5 sm:py-6">
        {/* Main grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <FooterBrand />
          </div>

          {/* Quick & Legal Links */}
          <div className="sm:col-span-2 lg:col-span-2">
            <FooterLinks />
          </div>

          {/* Contact */}
          <div className="sm:col-span-2 lg:col-span-1">
            <FooterContact />
          </div>
        </div>

        {/* Bottom bar: copyright + social */}
        <FooterBottom />
      </div>
    </footer>
  );
}
