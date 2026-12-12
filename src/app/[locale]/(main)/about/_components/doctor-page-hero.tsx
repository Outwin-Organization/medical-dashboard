import SectionHeader from '@/components/shared/section-header';

interface DoctorPageHeroProps {
  title: string;
  subtitle: string;
}

export default function DoctorPageHero({ title, subtitle }: DoctorPageHeroProps) {
  return (
    <div className="relative overflow-hidden py-16 sm:py-20 border-b border-white/10">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-20%] start-[-10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[120px]" />
      </div>
      <div className="container mx-auto px-4 xl:px-20 relative z-10">
        <SectionHeader
          title={title}
          subtitle={subtitle}
          theme="dark"
          as="h1"
        />
      </div>
    </div>
  );
}
