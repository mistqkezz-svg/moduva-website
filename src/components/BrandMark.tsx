interface BrandMarkProps {
  showSlogan?: boolean;
  slogan?: string;
}

export function BrandMark({ showSlogan = false, slogan }: BrandMarkProps) {
  return (
    <span className="inline-flex items-center gap-3 select-none">
      <svg
        className="w-8 h-8 shrink-0 text-[#1B5F8A] dark:text-[#3B98D4] transition-colors"
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path fill="currentColor" d="M0 0h25l25 25L75 0h25v100H71V56H29v44H0V0z" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display font-bold text-lg tracking-[0.14em] text-[#5C738F] dark:text-[#9FB5CE]">
          MODUVA
        </span>
        {showSlogan && slogan && (
          <span className="text-[11px] tracking-[0.14em] uppercase font-medium text-[#748BA9] dark:text-[#7F96AE] mt-1">
            {slogan}
          </span>
        )}
      </span>
    </span>
  );
}
