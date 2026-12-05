const naira = new Intl.NumberFormat('en-NG', { maximumFractionDigits: 0 });

/** ₦8,450,000 */
export const formatNaira = (value: number) => `₦${naira.format(value)}`;

/** ₦7.5M / ₦250K — used on chart axes */
export const formatNairaShort = (value: number) => {
  if (value >= 1_000_000) return `₦${+(value / 1_000_000).toFixed(1)}M`.replace('.0M', 'M');
  if (value >= 1_000) return `₦${Math.round(value / 1_000)}K`;
  return `₦${value}`;
};

export const greeting = (date = new Date()) => {
  const h = date.getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
};

export const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join('');
