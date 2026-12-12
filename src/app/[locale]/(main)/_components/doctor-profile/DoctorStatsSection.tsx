"use client";
import DoctorStatsGrid from './_components/doctor-stats';
import { useTranslations } from 'next-intl';
import { data } from '../../../../../../public/data/data';

export default function DoctorStatsSection() {
  const t = useTranslations('doctor');
  const { doctor_stats } = data.doctor;

  return (
    <section className="relative w-full overflow-hidden bg-background py-10 md:py-16 border-b border-border/40">
      <div className="container mx-auto px-4 xl:px-20 relative z-10 flex justify-center">
        <DoctorStatsGrid
          stats={doctor_stats}
          casesLabel={t('stats.cases')}
          surgeriesLabel={t('stats.surgeries')}
          branchesLabel={t('stats.branches')}
          experienceLabel={t('stats.experience')}
        />
      </div>
    </section>
  );
}
