import { useEffect, useRef, useState } from 'react';
import { Package } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  gradientClass?: string;
  zoomOnHover?: boolean;
}

function CustomIllustration({ kind, alt }: { kind: string; alt: string }) {
  if (kind === 'brass-pen') {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-gradient-to-br from-[#F5EFE6] via-[#EFE7DA] to-[#E6DCCB] flex items-center justify-center p-8"
      >
        <svg viewBox="0 0 320 220" className="w-full h-full max-w-[260px]" fill="none">
          <ellipse cx="160" cy="176" rx="108" ry="12" fill="#0F1D36" fillOpacity="0.08" />
          <g transform="rotate(-14 160 110)">
            <rect x="64" y="96" width="166" height="24" rx="4" fill="#B68B4C" />
            <rect x="64" y="96" width="166" height="8" rx="2" fill="#D4AF72" />
            <rect x="148" y="95" width="8" height="26" fill="#8D652E" />
            <polygon points="230,98 264,108 230,118" fill="#D8BA7D" />
            <line x1="246" y1="108" x2="264" y2="108" stroke="#0F1D36" strokeWidth="1.5" />
            <circle cx="244" cy="108" r="2.2" fill="#0F1D36" />
            <rect x="50" y="99" width="14" height="18" rx="2" fill="#9A7238" />
          </g>
        </svg>
      </div>
    );
  }

  if (kind === 'gan-charger') {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-gradient-to-br from-[#EEF2F6] via-[#E5E9F0] to-[#DCE2EC] flex items-center justify-center p-8"
      >
        <svg viewBox="0 0 320 220" className="w-full h-full max-w-[240px]" fill="none">
          <ellipse cx="160" cy="176" rx="82" ry="12" fill="#0F1D36" fillOpacity="0.09" />
          <rect x="108" y="56" width="104" height="106" rx="18" fill="#1E293B" />
          <rect x="112" y="60" width="96" height="98" rx="15" fill="#0F1D36" />
          <rect x="136" y="88" width="48" height="12" rx="6" fill="#334155" />
          <rect x="142" y="92" width="36" height="4" rx="2" fill="#EA580C" />
          <rect x="136" y="112" width="48" height="12" rx="6" fill="#334155" />
          <rect x="142" y="116" width="36" height="4" rx="2" fill="#94A3B8" />
          <rect x="130" y="42" width="10" height="16" rx="2" fill="#CBD5E1" />
          <rect x="180" y="42" width="10" height="16" rx="2" fill="#CBD5E1" />
        </svg>
      </div>
    );
  }

  if (kind === 'stoneware-carafe') {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-gradient-to-br from-[#F7F3EC] via-[#EFE9DF] to-[#E6DDD0] flex items-center justify-center p-8"
      >
        <svg viewBox="0 0 320 220" className="w-full h-full max-w-[240px]" fill="none">
          <ellipse cx="160" cy="184" rx="68" ry="11" fill="#0F1D36" fillOpacity="0.08" />
          <path
            d="M126 54 C126 48, 194 48, 194 54 L182 88 C198 112, 206 146, 194 176 C188 182, 132 182, 126 176 C114 146, 122 112, 138 88 Z"
            fill="#F4EFE6"
            stroke="#C7BDAF"
            strokeWidth="2.5"
          />
          <ellipse cx="160" cy="54" rx="34" ry="7" fill="#E3DACB" stroke="#C7BDAF" strokeWidth="2" />
          <circle cx="148" cy="128" r="2" fill="#9C8F7E" />
          <circle cx="172" cy="142" r="1.8" fill="#9C8F7E" />
          <circle cx="158" cy="156" r="2.2" fill="#9C8F7E" />
          <circle cx="142" cy="148" r="1.5" fill="#9C8F7E" />
          <circle cx="176" cy="118" r="1.7" fill="#9C8F7E" />
        </svg>
      </div>
    );
  }

  if (kind === 'key-organizer') {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-gradient-to-br from-[#EFECE6] via-[#E5E1D8] to-[#DAD4C8] flex items-center justify-center p-8"
      >
        <svg viewBox="0 0 320 220" className="w-full h-full max-w-[240px]" fill="none">
          <ellipse cx="160" cy="176" rx="92" ry="11" fill="#0F1D36" fillOpacity="0.08" />
          <g transform="rotate(-12 160 110)">
            <rect x="92" y="88" width="128" height="36" rx="18" fill="#334155" />
            <rect x="98" y="94" width="116" height="24" rx="12" fill="#475569" />
            <circle cx="114" cy="106" r="6" fill="#CBD5E1" />
            <circle cx="198" cy="106" r="6" fill="#CBD5E1" />
            <path d="M214 100 L254 96 L254 114 L214 112 Z" fill="#D4AF72" />
            <circle cx="78" cy="106" r="14" stroke="#94A3B8" strokeWidth="3.5" />
          </g>
        </svg>
      </div>
    );
  }

  if (kind === 'travel-pouch') {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-gradient-to-br from-[#EDF0F4] via-[#E3E7EE] to-[#D8DEE8] flex items-center justify-center p-8"
      >
        <svg viewBox="0 0 320 220" className="w-full h-full max-w-[240px]" fill="none">
          <ellipse cx="160" cy="178" rx="94" ry="12" fill="#0F1D36" fillOpacity="0.09" />
          <rect x="74" y="64" width="172" height="106" rx="16" fill="#374151" />
          <rect x="82" y="72" width="156" height="90" rx="12" fill="#4B5563" />
          <rect x="74" y="102" width="172" height="8" fill="#1F2937" />
          <rect x="196" y="96" width="20" height="20" rx="4" fill="#EA580C" />
          <rect x="96" y="124" width="52" height="6" rx="3" fill="#9CA3AF" fillOpacity="0.5" />
        </svg>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className="w-full h-full bg-gradient-to-br from-[#F5ECE2] via-[#ECE0D3] to-[#E2D1BF] flex items-center justify-center p-8"
    >
      <svg viewBox="0 0 320 220" className="w-full h-full max-w-[240px]" fill="none">
        <ellipse cx="160" cy="182" rx="84" ry="11" fill="#0F1D36" fillOpacity="0.08" />
        <rect x="86" y="64" width="148" height="106" rx="14" fill="#9A5B32" />
        <rect x="92" y="70" width="136" height="94" rx="10" stroke="#C88D63" strokeWidth="1.5" strokeDasharray="4 4" />
        <path d="M86 102 C128 114, 192 114, 234 102 L234 156 C234 164, 228 170, 220 170 L100 170 C92 170, 86 164, 86 156 Z" fill="#824925" />
        <rect x="116" y="52" width="88" height="20" rx="4" fill="#FAF8F5" />
        <rect x="128" y="60" width="44" height="4" rx="2" fill="#0F1D36" fillOpacity="0.25" />
      </svg>
    </div>
  );
}

export function EditorialImage({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[4/3]',
  gradientClass = 'bg-gradient-to-t from-[#0F1D36]/25 via-transparent to-transparent',
  zoomOnHover = true,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isShimmering, setIsShimmering] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const triggerTouchShimmer = () => {
    setIsShimmering(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setIsShimmering(false);
    }, 2400);
  };

  const isIllustration = src.startsWith('illustration:');
  const illustrationKind = isIllustration ? src.replace('illustration:', '') : '';

  return (
    <div
      onTouchStart={triggerTouchShimmer}
      onClick={triggerTouchShimmer}
      className={`dfh-image-fx bg-[#F2EFE9] ${aspectClass} ${className} ${
        isShimmering ? 'is-shimmering' : ''
      }`}
    >
      {isIllustration ? (
        <div className={`w-full h-full ${zoomOnHover ? 'dfh-image-media' : ''}`}>
          <CustomIllustration kind={illustrationKind} alt={alt} />
        </div>
      ) : !hasError && src ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover ${zoomOnHover ? 'dfh-image-media' : ''}`}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#F2EFE9] to-[#E6E0D4] text-[#0F1D36]/60 p-6 text-center">
          <Package className="w-8 h-8 mb-2 stroke-[1.5]" />
          <span className="text-xs font-medium">{alt}</span>
        </div>
      )}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${gradientClass}`}
      />
      <div aria-hidden="true" className="dfh-shimmer-glow" />
      <div aria-hidden="true" className="dfh-shimmer-sweep" />
    </div>
  );
}
