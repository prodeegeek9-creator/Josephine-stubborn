import { cn } from '@/lib/cn';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  tone?: 'dark' | 'light';
  className?: string;
}

const sizes = {
  sm: { mark: 'h-6 w-6 rounded-md', icon: 14, text: 'text-[13px]' },
  md: { mark: 'h-8 w-8 rounded-lg', icon: 18, text: 'text-base' },
  lg: { mark: 'h-10 w-10 rounded-xl', icon: 22, text: 'text-xl' },
  xl: { mark: 'h-11 w-11 rounded-xl', icon: 26, text: 'text-[26px]' },
};

export function LogoMark({ size = 'md', className }: Pick<LogoProps, 'size' | 'className'>) {
  const s = sizes[size];
  return (
    <span
      className={cn(
        'inline-grid shrink-0 place-items-center bg-gradient-to-br from-[#b28cff] via-brand-500 to-brand-700 shadow-glow',
        s.mark,
        className,
      )}
    >
      <svg width={s.icon} height={s.icon} viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M4 11 12 4l8 7v9h-5.5v-5.5h-5V20H4z" stroke="#fff" strokeWidth="2.2" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export function Logo({ size = 'md', tone = 'dark', className }: LogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <LogoMark size={size} />
      <span
        className={cn(
          'font-bold tracking-tight',
          sizes[size].text,
          tone === 'light' ? 'text-white' : 'text-ink',
        )}
      >
        EstateOS
      </span>
    </span>
  );
}
