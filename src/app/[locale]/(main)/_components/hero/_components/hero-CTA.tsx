'use client';

import { Link } from '@/i18n/navigation';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  Variants,
} from 'framer-motion';
import { scrollToSection } from '../../doctor-profile/DoctorProfile';

interface Props {
  primary: string;
  secondary: string;
}

const ctaVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.3 },
  },
};

export default function HeroCTA({ primary, secondary }: Props) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseY = useSpring(y, { stiffness: 150, damping: 15 });

  const rotateX = useTransform(mouseY, [-100, 100], [15, -15]);
  const rotateY = useTransform(mouseX, [-100, 100], [-15, 15]);

  return (
    <motion.div
      variants={ctaVariants}
      initial="hidden"
      animate="visible"
      className="mt-14 flex w-full flex-col items-center gap-3 [perspective:1000px] sm:mt-0 sm:w-auto sm:flex-row sm:gap-4 lg:items-start"
    >
      <motion.button
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          x.set(e.clientX - rect.left - rect.width / 2);
          y.set(e.clientY - rect.top - rect.height / 2);
        }}
        onMouseLeave={() => {
          x.set(0);
          y.set(0);
        }}
        onClick={scrollToSection}
        style={{ rotateX, rotateY }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="from-brand-action to-interactive-primary shadow-brand-action/20 animate-cta-pulse w-full rounded-full border-none bg-gradient-to-r px-10 py-3 text-sm font-bold text-white shadow-lg transition-all hover:opacity-90 sm:w-auto sm:px-16 sm:py-4 sm:text-base"
      >
        {primary}
      </motion.button>

      <Link href="/#services" className="w-full sm:w-auto">
        <motion.button
          style={{ rotateX, rotateY }}
          whileTap={{ scale: 0.95 }}
          whileHover={{ scale: 1.05 }}
          className="text-foreground border-border hover:bg-muted w-full rounded-full border-2 bg-transparent px-10 py-3 text-sm font-bold transition-all sm:w-auto sm:px-16 sm:py-4 sm:text-base"
        >
          {secondary}
        </motion.button>
      </Link>
    </motion.div>
  );
}
