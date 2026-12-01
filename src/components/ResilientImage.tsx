import { useEffect, useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function ResilientImage({ src, alt, className = '' }: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-6 bg-gradient-to-br from-[#EDF2F6] to-[#DCE4EC] dark:from-[#121E2B] dark:to-[#182738] text-center">
        <svg
          className="w-12 h-12 text-[#1B5F8A] dark:text-[#3B98D4] opacity-70"
          viewBox="0 0 100 100"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path fill="currentColor" d="M0 0h25l25 25L75 0h25v100H71V56H29v44H0V0z" />
        </svg>
        <span className="text-xs font-medium text-[#516477] dark:text-[#A9BACB]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
