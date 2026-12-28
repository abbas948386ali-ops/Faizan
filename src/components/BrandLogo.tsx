interface BrandLogoProps {
  compact?: boolean;
  onClick?: () => void;
}

export function BrandLogo({ compact = false, onClick }: BrandLogoProps) {
  const content = (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        width={compact ? 26 : 30}
        height={compact ? 26 : 30}
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1.25"
          y="1.25"
          width="29.5"
          height="29.5"
          rx="8"
          fill="#0C251C"
          stroke="#30483A"
          strokeWidth="1.25"
        />
        <path
          d="M9.5 22.5V9.5L22.5 22.5V9.5"
          stroke="#F5F7F3"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="22.5" cy="9.5" r="2.2" fill="#C4F54A" />
      </svg>
      <span
        className={`font-bold tracking-[0.16em] uppercase text-[#F5F7F3] ${
          compact ? 'text-[13px]' : 'text-[14px] sm:text-[15px]'
        }`}
      >
        Nexora <span className="text-[#C4F54A] font-semibold">Supply</span>
      </span>
    </span>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label="Nexora Supply Home"
        className="cursor-pointer rounded-lg transition-opacity hover:opacity-90"
      >
        {content}
      </button>
    );
  }

  return content;
}
