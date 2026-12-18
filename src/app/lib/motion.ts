import type { Transition } from "motion/react";

export const springPress: Transition = {
  type: "spring",
  stiffness: 520,
  damping: 32,
  mass: 0.8,
};

export const springDefault: Transition = {
  type: "spring",
  stiffness: 320,
  damping: 28,
  mass: 0.9,
};

export const springSheet: Transition = {
  type: "spring",
  stiffness: 360,
  damping: 34,
  mass: 1,
};

export const springGentle: Transition = {
  type: "spring",
  stiffness: 200,
  damping: 26,
  mass: 1,
};

export const cardRevealVariants = {
  hidden: { opacity: 0, y: 8 },
  show: (index = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      ...springDefault,
      delay: Math.min(index, 9) * 0.03,
    },
  }),
};

export function triggerHapticTick() {
  if (typeof navigator !== "undefined" && "vibrate" in navigator) {
    try {
      navigator.vibrate(8);
    } catch {
      // Ignore if blocked by browser policy
    }
  }
}
