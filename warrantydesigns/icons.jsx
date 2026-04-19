// Hand-drawn style icons — simple stroke SVGs.
// All icons: 24x24 default, currentColor, stroke-based.

const Ic = {
  Fridge: ({ s = 48, c = 'currentColor' }) => (
    <svg width={s} height={s} viewBox="0 0 48 48" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="12" y="6" width="24" height="36" rx="3" />
      <path d="M12 20 H36" />
      <path d="M16 12 V16" />
      <path d="M16 26 V32" />
    </svg>
  ),
  AC: ({ s = 48, c = 'currentColor' }) => (
    <svg width={s} height={s} viewBox="0 0 48 48" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="12" width="36" height="16" rx="3" />
      <path d="M10 22 H38" />
      <path d="M14 32 Q14 36 18 36" />
      <path d="M24 32 Q24 38 28 38" />
      <path d="M34 32 Q34 36 38 36" />
    </svg>
  ),
  Washer: ({ s = 48, c = 'currentColor' }) => (
    <svg width={s} height={s} viewBox="0 0 48 48" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="10" y="6" width="28" height="36" rx="3" />
      <circle cx="24" cy="28" r="9" />
      <circle cx="24" cy="28" r="5" />
      <circle cx="16" cy="12" r="0.8" fill={c} />
      <circle cx="20" cy="12" r="0.8" fill={c} />
      <path d="M28 11 H34" />
    </svg>
  ),
  TV: ({ s = 48, c = 'currentColor' }) => (
    <svg width={s} height={s} viewBox="0 0 48 48" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="10" width="38" height="24" rx="2" />
      <path d="M18 40 L24 34 L30 40" />
    </svg>
  ),
  Microwave: ({ s = 48, c = 'currentColor' }) => (
    <svg width={s} height={s} viewBox="0 0 48 48" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="12" width="38" height="24" rx="2" />
      <rect x="9" y="16" width="22" height="16" />
      <path d="M34 18 V22" />
      <path d="M34 26 V30" />
      <circle cx="37" cy="18" r="0.7" fill={c} />
    </svg>
  ),
  Sofa: ({ s = 48, c = 'currentColor' }) => (
    <svg width={s} height={s} viewBox="0 0 48 48" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 26 Q6 20 10 20 Q14 20 14 26 V32 H34 V26 Q34 20 38 20 Q42 20 42 26 V36 H6 Z" />
      <path d="M14 32 Q24 28 34 32" />
      <path d="M10 36 V40" />
      <path d="M38 36 V40" />
    </svg>
  ),
  Mattress: ({ s = 48, c = 'currentColor' }) => (
    <svg width={s} height={s} viewBox="0 0 48 48" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="16" width="40" height="20" rx="4" />
      <path d="M4 22 H44" />
      <path d="M10 28 V32" />
      <path d="M18 28 V32" />
      <path d="M26 28 V32" />
      <path d="M34 28 V32" />
      <path d="M8 36 V40" />
      <path d="M40 36 V40" />
    </svg>
  ),
  Dishwasher: ({ s = 48, c = 'currentColor' }) => (
    <svg width={s} height={s} viewBox="0 0 48 48" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="8" y="6" width="32" height="36" rx="2" />
      <path d="M8 14 H40" />
      <circle cx="14" cy="10" r="0.8" fill={c} />
      <circle cx="18" cy="10" r="0.8" fill={c} />
      <path d="M30 10 H36" />
      <path d="M14 22 H34" />
      <path d="M14 30 H34" />
    </svg>
  ),
  Chimney: ({ s = 48, c = 'currentColor' }) => (
    <svg width={s} height={s} viewBox="0 0 48 48" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 6 H40 L36 22 H12 Z" />
      <rect x="14" y="22" width="20" height="8" />
      <path d="M18 34 V40" />
      <path d="M24 34 V40" />
      <path d="M30 34 V40" />
    </svg>
  ),
  Geyser: ({ s = 48, c = 'currentColor' }) => (
    <svg width={s} height={s} viewBox="0 0 48 48" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="12" y="6" width="24" height="30" rx="4" />
      <circle cx="24" cy="16" r="4" />
      <path d="M20 26 H28" />
      <path d="M16 42 V36" />
      <path d="M32 42 V36" />
    </svg>
  ),
  Camera: ({ s = 24, c = 'currentColor', w = 1.8 }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 7 Q3 6 4 6 H7 L9 4 H15 L17 6 H20 Q21 6 21 7 V18 Q21 19 20 19 H4 Q3 19 3 18 Z" />
      <circle cx="12" cy="12" r="4" />
    </svg>
  ),
  Plus: ({ s = 24, c = 'currentColor', w = 2 }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 5 V19 M5 12 H19" />
    </svg>
  ),
  Search: ({ s = 20, c = 'currentColor', w = 1.8 }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="7" />
      <path d="M16 16 L20 20" />
    </svg>
  ),
  ChevRight: ({ s = 18, c = 'currentColor', w = 2 }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 5 L16 12 L9 19" />
    </svg>
  ),
  ChevLeft: ({ s = 18, c = 'currentColor', w = 2 }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 5 L8 12 L15 19" />
    </svg>
  ),
  Check: ({ s = 20, c = 'currentColor', w = 2 }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12 L10 18 L20 6" />
    </svg>
  ),
  Sparkle: ({ s = 20, c = 'currentColor', w = 1.8 }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 4 L13.5 10.5 L20 12 L13.5 13.5 L12 20 L10.5 13.5 L4 12 L10.5 10.5 Z" />
      <path d="M18 4 L18.8 6.2 L21 7 L18.8 7.8 L18 10" />
    </svg>
  ),
  Home: ({ s = 22, c = 'currentColor', w = 1.8 }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 11 L12 4 L20 11 V20 H4 Z" />
      <path d="M10 20 V14 H14 V20" />
    </svg>
  ),
  Grid: ({ s = 22, c = 'currentColor', w = 1.8 }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="4" width="7" height="7" /><rect x="13" y="4" width="7" height="7" />
      <rect x="4" y="13" width="7" height="7" /><rect x="13" y="13" width="7" height="7" />
    </svg>
  ),
  Bell: ({ s = 22, c = 'currentColor', w = 1.8 }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 16 V11 Q6 6 12 6 Q18 6 18 11 V16 L20 18 H4 Z" />
      <path d="M10 20 Q12 22 14 20" />
    </svg>
  ),
  User: ({ s = 22, c = 'currentColor', w = 1.8 }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20 Q4 14 12 14 Q20 14 20 20" />
    </svg>
  ),
  Calendar: ({ s = 18, c = 'currentColor', w = 1.8 }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="6" width="16" height="15" rx="2" />
      <path d="M4 11 H20" />
      <path d="M8 3 V7" /><path d="M16 3 V7" />
    </svg>
  ),
  Tag: ({ s = 18, c = 'currentColor', w = 1.8 }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12 L4 4 L12 4 L20 12 L12 20 Z" />
      <circle cx="8" cy="8" r="1.4" />
    </svg>
  ),
  Phone: ({ s = 18, c = 'currentColor', w = 1.8 }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 4 L9 4 L10 9 L8 11 Q10 15 13 17 L15 15 L20 16 L20 20 Q20 21 19 21 Q11 21 5 14 Q3 9 3 5 Q3 4 4 4 Z" />
    </svg>
  ),
  Clock: ({ s = 18, c = 'currentColor', w = 1.8 }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7 V12 L15 15" />
    </svg>
  ),
  Image: ({ s = 18, c = 'currentColor', w = 1.8 }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <circle cx="8" cy="10" r="1.5" />
      <path d="M3 17 L9 12 L14 16 L17 14 L21 17" />
    </svg>
  ),
  Edit: ({ s = 18, c = 'currentColor', w = 1.8 }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 20 H8 L18 10 L14 6 L4 16 Z" />
      <path d="M14 6 L18 10" />
    </svg>
  ),
  Flash: ({ s = 18, c = 'currentColor', w = 1.8 }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <path d="M13 2 L4 14 H11 L10 22 L20 10 H13 Z" />
    </svg>
  ),
  Share: ({ s = 18, c = 'currentColor', w = 1.8 }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3 V15" />
      <path d="M7 8 L12 3 L17 8" />
      <path d="M5 14 V20 H19 V14" />
    </svg>
  ),
  Trash: ({ s = 18, c = 'currentColor', w = 1.8 }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 7 H19" />
      <path d="M9 7 V4 H15 V7" />
      <path d="M6 7 L7 20 H17 L18 7" />
    </svg>
  ),
  Shield: ({ s = 22, c = 'currentColor', w = 1.8 }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3 L20 6 V12 Q20 18 12 21 Q4 18 4 12 V6 Z" />
      <path d="M9 12 L11 14 L15 10" />
    </svg>
  ),
  Upload: ({ s = 22, c = 'currentColor', w = 1.8 }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 16 V4" />
      <path d="M7 9 L12 4 L17 9" />
      <path d="M4 20 H20" />
    </svg>
  ),
};

window.Ic = Ic;
