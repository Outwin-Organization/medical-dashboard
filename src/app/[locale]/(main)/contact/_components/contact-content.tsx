'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { getWhatsAppHref } from '@/lib/site-contact';

export default function ContactSection() {
  const t = useTranslations('contactPage');
  const tCommon = useTranslations('common');

  const branches = [
    {
      key: 'branch1',
      name: t('branch1.name'),
      address: t('branch1.address'),
      phone: t('branch1.phone'),
      email: 'mansoura@medical.com',
      mapUrl:
        'https://maps.google.com/maps?q=31.0409,31.3785&hl=ar&z=15&output=embed',
    },
    {
      key: 'branch2',
      name: t('branch2.name'),
      address: t('branch2.address'),
      phone: t('branch2.phone'),
      email: 'damietta@medical.com',
      mapUrl:
        'https://maps.google.com/maps?q=31.4175,31.8144&hl=ar&z=15&output=embed',
    },
    {
      key: 'branch3',
      name: t('branch3.name'),
      address: t('branch3.address'),
      phone: t('branch3.phone'),
      email: 'mansoura2@medical.com',
      mapUrl:
        'https://maps.google.com/maps?q=31.0365,31.3698&hl=ar&z=15&output=embed',
    },
  ];

  const [activeBranch, setActiveBranch] = useState(branches[0]);

  return (
    <section className="py-16">
      <div className="container mx-auto px-4 xl:px-20">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] bg-[size:16px_28px]" />

        <div className="relative z-10 flex flex-col gap-8">
          {/* Branch List */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {branches.map((branch) => {
              const isActive = activeBranch.key === branch.key;
              return (
                <button
                  key={branch.key}
                  onClick={() => setActiveBranch(branch)}
                  className={`flex flex-col justify-between rounded-2xl border p-5 text-start transition-all duration-300 ${
                    isActive
                      ? 'border-primary bg-primary/5 shadow-primary/5 shadow-md'
                      : 'border-border/60 bg-card/50 hover:border-primary/30 hover:bg-card'
                  }`}
                >
                  <div>
                    <h3
                      className={`mb-2 text-sm font-bold ${isActive ? 'text-primary' : 'text-foreground'}`}
                    >
                      {branch.name}
                    </h3>
                    <p className="text-muted-foreground mb-4 line-clamp-2 text-xs leading-relaxed">
                      {branch.address}
                    </p>
                  </div>
                  <span
                    className={`text-[11px] font-bold tracking-wider uppercase ${isActive ? 'text-primary' : 'text-muted-foreground'}`}
                  >
                    {isActive ? 'Active Location' : 'View on Map'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Branch Details */}
          <div className="bg-card/60 border-border/50 grid grid-cols-1 gap-4 rounded-3xl border p-6 backdrop-blur-md sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 text-primary shrink-0 rounded-xl p-3">
                <MapPin size={20} />
              </div>
              <div>
                <h4 className="text-foreground mb-1 text-sm font-bold">
                  Address
                </h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {activeBranch.address}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 text-primary shrink-0 rounded-xl p-3">
                <Phone size={20} />
              </div>
              <div>
                <h4 className="text-foreground mb-1 text-sm font-bold">
                  Phone
                </h4>
                <a
                  href={getWhatsAppHref(tCommon('whatsappMessage'))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary text-sm transition-colors"
                >
                  {activeBranch.phone}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 text-primary shrink-0 rounded-xl p-3">
                <Mail size={20} />
              </div>
              <div>
                <h4 className="text-foreground mb-1 text-sm font-bold">
                  Email
                </h4>
                <a
                  href={`mailto:${activeBranch.email}`}
                  className="text-muted-foreground hover:text-primary text-sm transition-colors"
                >
                  {activeBranch.email}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 text-primary shrink-0 rounded-xl p-3">
                <Clock size={20} />
              </div>
              <div>
                <h4 className="text-foreground mb-1 text-sm font-bold">
                  Working Hours
                </h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Sat – Thu: 8 AM – 9 PM
                </p>
              </div>
            </div>
          </div>

          {/* Google Maps */}
          <div className="border-border/50 bg-muted relative h-[320px] w-full overflow-hidden rounded-3xl border shadow-lg">
            <iframe
              src={activeBranch.mapUrl}
              className="absolute inset-0 h-full w-full border-0"
              allowFullScreen={false}
              loading="lazy"
              title={activeBranch.name}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
