'use client';

import { DoctorStats } from '../../../../../../../public/data/data.types';
import { CountUp } from '@/components/shared/count-up';

function StatItem({
  value,
  label,
  delay = 0,
}: {
  value: number;
  label: string;
  delay?: number;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-brand-action/12 bg-surface-raised/70 p-5 text-center shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
      <CountUp
        value={value}
        delay={delay}
        className="bg-gradient-to-br from-brand-action to-interactive-primary bg-clip-text text-4xl font-black tracking-tight text-transparent sm:text-5xl"
      />
      <span className="text-text-muted mt-2 text-xs font-bold tracking-wider uppercase sm:text-sm">
        {label}
      </span>
    </div>
  );
}

export default function DoctorStatsGrid({
  stats,
  casesLabel,
  surgeriesLabel,
  branchesLabel,
  experienceLabel,
}: {
  stats: DoctorStats;
  casesLabel: string;
  surgeriesLabel: string;
  branchesLabel: string;
  experienceLabel: string;
}) {
  return (
    <div className="grid w-full grid-cols-2 gap-4 md:grid-cols-4">
      <StatItem value={stats.cases} label={casesLabel} delay={0} />
      <StatItem value={stats.surgeries} label={surgeriesLabel} delay={0.1} />
      <StatItem value={stats.branches} label={branchesLabel} delay={0.2} />
      <StatItem value={stats.experience} label={experienceLabel} delay={0.3} />
    </div>
  );
}
