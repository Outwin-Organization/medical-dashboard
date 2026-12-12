'use client';

import { useState, useMemo } from 'react';
import { Search, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { CategoryBadge } from './faq-category-badge';
import { AccordionItem } from './faq-accordion-items';
import Empty from '@/components/shared/empty';
import { container, faqList, itemVar } from '@/lib/animations/faq-animation';
import { data } from '../../../../../../public/data/data';

export default function FaqList() {
  // Translation
  const t = useTranslations('faq.list');
  const tCat = useTranslations('faq.categories');
  const tItems = useTranslations('faq.items');
  const { faq_categories, faqItem } = data.faq;
  // State
  const [activeCategory, setActiveCategory] = useState<FAQCategory | 'All'>(
    'All',
  );
  const [search, setSearch] = useState('');

  // Function
  const filtered = useMemo(() => {
    return faqItem.filter((item) => {
      const question = tItems(`${item.id}.question`);
      const answer = tItems(`${item.id}.answer`);
      const matchesCategory =
        activeCategory === 'All' || item.category === activeCategory;
      const matchesSearch =
        search.trim() === '' ||
        question.toLowerCase().includes(search.toLowerCase()) ||
        answer.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search, tItems]);

  return (
    <motion.section
      variants={faqList}
      initial="hidden"
      animate="show"
      className="relative overflow-hidden pt-5"
    >
      <div className="container mx-auto max-w-3xl px-4">
        {/* Search bar */}
        <div className="relative mb-8">
          <Search className="text-muted-foreground absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t('searchPlaceholder')}
            className="border-border bg-card text-foreground placeholder:text-muted-foreground focus:ring-ring w-full rounded-xl border py-3 pr-11 pl-11 text-sm transition-shadow duration-200 focus:ring-2 focus:outline-none"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              aria-label={t('clearSearch')}
              className="text-muted-foreground hover:text-foreground absolute top-1/2 right-4 -translate-y-1/2 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Category filters */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="mb-8 flex flex-wrap gap-2"
        >
          <motion.div variants={itemVar}>
            <CategoryBadge
              label={t('allCategories')}
              active={activeCategory === 'All'}
              onClick={() => setActiveCategory('All')}
            />
          </motion.div>

          {faq_categories.map((cat) => (
            <motion.div key={cat} variants={itemVar}>
              <CategoryBadge
                label={tCat(cat)}
                active={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Results count */}
        <p className="text-muted-foreground mb-4 text-xs">
          {filtered.length !== 1
            ? t('resultsCountPlural', { count: filtered.length })
            : t('resultsCount', { count: filtered.length })}
        </p>

        {/* FAQ accordion */}
        <div className="max-h-170 overflow-y-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {filtered.length > 0 ? (
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="flex flex-col gap-3"
            >
              {filtered.map((item, index) => (
                <motion.div key={item.id} variants={itemVar}>
                  <AccordionItem item={item} index={index} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <Empty
              icon={Search}
              message={t('empty.message')}
              showAction
              actionLabel={t('empty.reset')}
              onAction={() => {
                setSearch('');
                setActiveCategory('All');
              }}
            />
          )}
        </div>
      </div>
    </motion.section>
  );
}
