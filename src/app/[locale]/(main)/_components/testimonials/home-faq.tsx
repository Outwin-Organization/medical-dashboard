import { getTranslations } from 'next-intl/server';
import SectionHeader from '@/components/shared/section-header';
import FaqList from '../../faq/_components/faq-list';
import Section from '@/components/shared/section';

export default async function HomeFAQ() {
  const t = await getTranslations('faq.hero');

  return (
    <div className="w-full">
      <SectionHeader
        badge={t('badge')}
        title={t('title')}
        subtitle={t('subtitle')}
        theme="light"
        className="mb-12"
      />

      {/* We use the same FaqList component from the FAQ page */}
      <div className="w-full">
        <FaqList />
      </div>
    </div>
  );
}
