export const COLORS = {
  background: '#0B0B0F',
  surface: '#16161D',
  surfaceElevated: '#1F1F29',
  border: '#2A2429',
  primary: '#E11D48',
  primaryDark: '#9F1239',
  text: '#F8FAFC',
  textSecondary: '#9CA3AF',
  success: '#10B981',
  successBg: '#0D2B22',
  danger: '#EF4444',
  dangerBg: '#2A1218',
  dangerText: '#FCA5A5',
  disabledBg: '#27272A',
  disabledText: '#71717A',
  warning: '#F59E0B',
};

export const STAT_COLORS = {
  power: '#E11D48',
  defense: '#3B82F6',
  magic: '#A855F7',
  speed: '#10B981',
};

export const DIFFICULTY_COLORS = {
  kolay: '#10B981',
  easy: '#10B981',
  orta: '#F59E0B',
  medium: '#F59E0B',
  zor: '#EF4444',
  hard: '#EF4444',
  'çok zor': '#E11D48',
  'cok zor': '#E11D48',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
};

export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  pill: 999,
};

export const FONT_SIZES = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 20,
  xl: 26,
};

export function getDifficultyColor(difficulty) {
  if (!difficulty) {
    return COLORS.textSecondary;
  }
  const key = String(difficulty).trim().toLowerCase();
  return DIFFICULTY_COLORS[key] || COLORS.warning;
}
