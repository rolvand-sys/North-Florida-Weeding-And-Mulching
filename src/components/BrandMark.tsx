interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'dark' | 'light';
}

export function BrandMark({ size = 'md', variant = 'dark' }: BrandMarkProps) {
  const dimensions =
    size === 'sm'
      ? 'w-11 h-11 rounded-full'
      : size === 'lg'
        ? 'w-16 h-16 rounded-full'
        : 'w-12 h-12 sm:w-14 sm:h-14 rounded-full';

  const bg =
    variant === 'light'
      ? 'bg-white border-[#526D65] text-[#182421]'
      : 'bg-[#182421] border-[#F2C6CF]/85 text-[#FAF8F6]';

  return (
    <span
      className={`inline-flex flex-col items-center justify-center ${dimensions} ${bg} border-2 shadow-sm shrink-0 select-none relative overflow-hidden`}
      aria-hidden="true"
    >
      <span
        className={`h-1 rounded-full bg-[#B83252] mb-0.5 ${
          size === 'sm' ? 'w-4' : size === 'lg' ? 'w-7' : 'w-5'
        }`}
      />
      <span
        className={`font-display font-extrabold leading-none tracking-tight ${
          size === 'sm' ? 'text-[11px]' : size === 'lg' ? 'text-base' : 'text-xs sm:text-sm'
        }`}
      >
        NFW
      </span>
    </span>
  );
}
