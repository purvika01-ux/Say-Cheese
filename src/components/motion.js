// Shared motion presets
export const ease = [0.22, 1, 0.36, 1]

/** Stagger container + item variants for grids. */
export const staggerParent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}

export const staggerChild = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
}
