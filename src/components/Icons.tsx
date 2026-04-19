// Hand-drawn style SVG icons adapted from design wireframes
// All icons are React components, stroke-based, currentColor

interface IconProps {
  s?: number;
  c?: string;
  w?: number;
}

export const Ic = {
  Fridge: ({ s = 48, c = "currentColor" }: IconProps) => (
    <svg width={s} height={s} viewBox="0 0 48 48" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="12" y="6" width="24" height="36" rx="3" />
      <path d="M12 20 H36" />
      <path d="M16 12 V16" />
      <path d="M16 26 V32" />
    </svg>
  ),
  AC: ({ s = 48, c = "currentColor" }: IconProps) => (
    <svg width={s} height={s} viewBox="0 0 48 48" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="12" width="36" height="16" rx="3" />
      <path d="M10 22 H38" />
      <path d="M14 32 Q14 36 18 36" />
      <path d="M24 32 Q24 38 28 38" />
      <path d="M34 32 Q34 36 38 36" />
    </svg>
  ),
  Washer: ({ s = 48, c = "currentColor" }: IconProps) => (
    <svg width={s} height={s} viewBox="0 0 48 48" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="10" y="6" width="28" height="36" rx="3" />
      <circle cx="24" cy="28" r="9" />
      <circle cx="24" cy="28" r="5" />
      <circle cx="16" cy="12" r="0.8" fill={c} />
      <circle cx="20" cy="12" r="0.8" fill={c} />
      <path d="M28 11 H34" />
    </svg>
  ),
  TV: ({ s = 48, c = "currentColor" }: IconProps) => (
    <svg width={s} height={s} viewBox="0 0 48 48" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="10" width="38" height="24" rx="2" />
      <path d="M18 40 L24 34 L30 40" />
    </svg>
  ),
  Microwave: ({ s = 48, c = "currentColor" }: IconProps) => (
    <svg width={s} height={s} viewBox="0 0 48 48" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="12" width="38" height="24" rx="2" />
      <rect x="9" y="16" width="22" height="16" />
      <path d="M34 18 V22" />
      <path d="M34 26 V30" />
      <circle cx="37" cy="18" r="0.7" fill={c} />
    </svg>
  ),
  Geyser: ({ s = 48, c = "currentColor" }: IconProps) => (
    <svg width={s} height={s} viewBox="0 0 48 48" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="12" y="6" width="24" height="30" rx="4" />
      <circle cx="24" cy="16" r="4" />
      <path d="M20 26 H28" />
      <path d="M16 42 V36" />
      <path d="M32 42 V36" />
    </svg>
  ),
  Camera: ({ s = 24, c = "currentColor", w = 1.8 }: IconProps) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 7 Q3 6 4 6 H7 L9 4 H15 L17 6 H20 Q21 6 21 7 V18 Q21 19 20 19 H4 Q3 19 3 18 Z" />
      <circle cx="12" cy="12" r="4" />
    </svg>
  ),
  Shield: ({ s = 22, c = "currentColor", w = 1.8 }: IconProps) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3 L20 6 V12 Q20 18 12 21 Q4 18 4 12 V6 Z" />
      <path d="M9 12 L11 14 L15 10" />
    </svg>
  ),
  Home: ({ s = 22, c = "currentColor", w = 1.8 }: IconProps) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 11 L12 4 L20 11 V20 H4 Z" />
      <path d="M10 20 V14 H14 V20" />
    </svg>
  ),
  Search: ({ s = 20, c = "currentColor", w = 1.8 }: IconProps) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="7" />
      <path d="M16 16 L20 20" />
    </svg>
  ),
  ChevRight: ({ s = 18, c = "currentColor", w = 2 }: IconProps) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 5 L16 12 L9 19" />
    </svg>
  ),
  ChevLeft: ({ s = 18, c = "currentColor", w = 2 }: IconProps) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 5 L8 12 L15 19" />
    </svg>
  ),
  Check: ({ s = 20, c = "currentColor", w = 2 }: IconProps) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12 L10 18 L20 6" />
    </svg>
  ),
  Sparkle: ({ s = 20, c = "currentColor", w = 1.8 }: IconProps) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 4 L13.5 10.5 L20 12 L13.5 13.5 L12 20 L10.5 13.5 L4 12 L10.5 10.5 Z" />
      <path d="M18 4 L18.8 6.2 L21 7 L18.8 7.8 L18 10" />
    </svg>
  ),
  Plus: ({ s = 24, c = "currentColor", w = 2 }: IconProps) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 5 V19 M5 12 H19" />
    </svg>
  ),
  Bell: ({ s = 22, c = "currentColor", w = 1.8 }: IconProps) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 16 V11 Q6 6 12 6 Q18 6 18 11 V16 L20 18 H4 Z" />
      <path d="M10 20 Q12 22 14 20" />
    </svg>
  ),
  User: ({ s = 22, c = "currentColor", w = 1.8 }: IconProps) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20 Q4 14 12 14 Q20 14 20 20" />
    </svg>
  ),
  Calendar: ({ s = 18, c = "currentColor", w = 1.8 }: IconProps) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="6" width="16" height="15" rx="2" />
      <path d="M4 11 H20" />
      <path d="M8 3 V7" /><path d="M16 3 V7" />
    </svg>
  ),
  Trash: ({ s = 18, c = "currentColor", w = 1.8 }: IconProps) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 7 H19" />
      <path d="M9 7 V4 H15 V7" />
      <path d="M6 7 L7 20 H17 L18 7" />
    </svg>
  ),
  Edit: ({ s = 18, c = "currentColor", w = 1.8 }: IconProps) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 20 H8 L18 10 L14 6 L4 16 Z" />
      <path d="M14 6 L18 10" />
    </svg>
  ),
  Settings: ({ s = 22, c = "currentColor", w = 1.8 }: IconProps) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2 L13 5 L15 4 L14 7 L17 7 L15 9 L18 10 L15 11 L16 14 L13 13 L13 16 L11 14 L9 16 L9 13 L6 14 L7 11 L4 10 L7 9 L5 7 L8 7 L7 4 L9 5 Z" />
    </svg>
  ),
};

// Map category keys to icon components
export const categoryIcons: Record<string, (props: IconProps) => JSX.Element> = {
  refrigerator: Ic.Fridge,
  washing_machine: Ic.Washer,
  air_conditioner: Ic.AC,
  television: Ic.TV,
  smartphone: Ic.Shield,
  laptop_tablet: Ic.Shield,
  water_purifier: Ic.Shield,
  microwave_oven: Ic.Microwave,
  mixer_grinder: Ic.Shield,
  geyser: Ic.Geyser,
  inverter_ups: Ic.Shield,
  fan_cooler: Ic.Shield,
  wearables_audio: Ic.Shield,
  printer_router: Ic.Shield,
  furniture: Ic.Shield,
  other: Ic.Shield,
};
