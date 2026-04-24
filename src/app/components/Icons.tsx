type P = { className?: string };

export const IconPaperPlane = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 3L10.5 13.5" />
    <path d="M21 3l-7 18-3.5-7.5L3 10l18-7z" />
  </svg>
);

export const IconPresence = ({ className }: P) => (
  <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.2">
    <circle cx="17" cy="24" r="7" />
    <circle cx="31" cy="24" r="7" />
    <circle cx="17" cy="24" r="2" fill="currentColor" />
    <circle cx="31" cy="24" r="2" fill="currentColor" />
  </svg>
);

export const IconGate = ({ className }: P) => (
  <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
    <path d="M24 6 L10 20 V42 H38 V20 Z" />
    <path d="M24 42 V24" />
    <path d="M18 24 H30" />
    <path d="M24 10 L24 4 M24 4 L22 6 M24 4 L26 6" />
  </svg>
);

export const IconLock = ({ className }: P) => (
  <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
    <rect x="12" y="22" width="24" height="18" rx="3" />
    <path d="M17 22v-6a7 7 0 0114 0v6" />
    <circle cx="24" cy="30" r="2" fill="currentColor" />
    <path d="M24 32v3" />
  </svg>
);

export const IconPlant = ({ className }: P) => (
  <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
    <path d="M24 40V22" />
    <path d="M24 24c-6 0-10-4-10-10 6 0 10 4 10 10z" fill="currentColor" fillOpacity="0.08" />
    <path d="M24 22c5 0 9-3 9-9-5 0-9 3-9 9z" fill="currentColor" fillOpacity="0.08" />
    <path d="M14 40h20l-2 4H16z" />
  </svg>
);

export const IconCloud = ({ className }: P) => (
  <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.2">
    <path d="M14 32a6 6 0 010-12 8 8 0 0115-2 6 6 0 011 12H14z" />
  </svg>
);

export const IconShield = ({ className }: P) => (
  <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M24 6l14 5v11c0 9-6 15-14 20-8-5-14-11-14-20V11z" />
    <path d="M18 24l4 4 8-9" />
  </svg>
);

export const IconDocker = ({ className }: P) => (
  <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.2">
    <rect x="10" y="22" width="6" height="6" />
    <rect x="18" y="22" width="6" height="6" />
    <rect x="26" y="22" width="6" height="6" />
    <rect x="18" y="14" width="6" height="6" />
    <path d="M6 30c4 6 14 8 22 6 6-1 10-5 11-10 2 2 4 2 6 1-2 4-6 6-11 7-5 7-17 8-25 3z" />
  </svg>
);

export const IconStar = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2l1.5 7L21 10.5 15 15l2 7-5-4-5 4 2-7-6-4.5L10.5 9z" opacity="0.9" />
  </svg>
);
