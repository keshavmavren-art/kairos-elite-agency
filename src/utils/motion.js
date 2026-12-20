export const ARCHITECTURAL_EASE = [0.22, 1, 0.36, 1]

export const REVEAL_VIEWPORT = {
  once: true,
  amount: 0.16,
}

export const fadeUpVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.72,
      delay,
      ease: ARCHITECTURAL_EASE,
    },
  }),
}
