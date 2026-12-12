export const mobileMenuVariants = {
  hidden: {
    y: '-10%',
    opacity: 0,
  },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.3,
    },
  },
  exit: {
    y: '-10%',
    opacity: 0,
    transition: {
      duration: 0.2,
    },
  },
};