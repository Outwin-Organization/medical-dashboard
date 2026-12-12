'use client';

import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';
import {
  accordionBody,
  accordionChevron,
} from '@/lib/animations/faq-animation';

export function AccordionItem({
  item,
  index,
}: {
  item: FAQItem;
  index: number;
}) {
  // Translation
  const t = useTranslations('faq.items');

  // State
  const [open, setOpen] = useState(false);

  // Variables
  const question = t(`${item.id}.question`);
  const answer = t(`${item.id}.answer`);

  return (
    <div className="border-border overflow-hidden rounded-xl border transition-shadow hover:shadow-md">
      {/* Header */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="bg-card hover:bg-muted flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium"
      >
        <span className="flex items-center gap-3">
          <span className="bg-sidebar-primary flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white">
            {index + 1}
          </span>
          <span className="text-card-foreground">{question}</span>
        </span>

        <motion.div
          variants={accordionChevron}
          animate={open ? 'open' : 'closed'}
        >
          <ChevronDown className="text-muted-foreground h-5 w-5 shrink-0" />
        </motion.div>
      </button>

      {/* Body */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            variants={accordionBody}
            initial="hidden"
            animate="show"
            exit="exit"
          >
            <p className="border-border bg-card text-muted-foreground border-t px-5 py-4 text-sm leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
