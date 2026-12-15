import { SyntheticEvent, useEffect, useRef } from 'react';

const ALL_IMAGES = [
  'https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif',
  'https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif',
  'https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif',
  'https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif',
  'https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif',
  'https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif',
  'https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif',
  'https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif',
  'https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif',
  'https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif',
  'https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif',
  'https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif',
  'https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif',
  'https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif',
  'https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif',
  'https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif',
  'https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif',
  'https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif',
  'https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif',
  'https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif',
  'https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif',
];

const ROW_1 = ALL_IMAGES.slice(0, 11);
const ROW_2 = ALL_IMAGES.slice(11);

const ROW_1_TRIPLED = [...ROW_1, ...ROW_1, ...ROW_1];
const ROW_2_TRIPLED = [...ROW_2, ...ROW_2, ...ROW_2];

function getFallbackUrl(src: string): string {
  const match = src.match(/\/(hero-[a-z0-9-]+)-preview-[^/]+\.gif$/i);
  return match
    ? `https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/gif-previews/${match[1]}-poster.webp`
    : '';
}

function handleImageError(
  e: SyntheticEvent<HTMLImageElement>,
  originalSrc: string
) {
  const img = e.currentTarget;
  if (img.dataset.fallbackApplied === '1') return;
  const fallback = getFallbackUrl(originalSrc);
  if (fallback) {
    img.dataset.fallbackApplied = '1';
    img.src = fallback;
  }
}

export function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateTransforms = () => {
      if (!sectionRef.current || !row1Ref.current || !row2Ref.current) return;
      const sectionTop =
        sectionRef.current.getBoundingClientRect().top + window.scrollY;
      const offset =
        (window.scrollY - sectionTop + window.innerHeight) * 0.3;

      row1Ref.current.style.transform = `translateX(${offset - 200}px)`;
      row2Ref.current.style.transform = `translateX(${-(offset - 200)}px)`;
    };

    updateTransforms();
    window.addEventListener('scroll', updateTransforms, { passive: true });
    window.addEventListener('resize', updateTransforms, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateTransforms);
      window.removeEventListener('resize', updateTransforms);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden"
    >
      <div className="flex flex-col gap-3">
        <div className="w-max -translate-x-1/3">
          <div
            ref={row1Ref}
            className="flex gap-3"
            style={{ willChange: 'transform', transform: 'translateX(-200px)' }}
          >
            {ROW_1_TRIPLED.map((src, idx) => (
              <img
                key={`row1-${idx}`}
                src={src}
                alt={`Portfolio preview ${idx + 1}`}
                loading="lazy"
                onError={(e) => handleImageError(e, src)}
                className="w-[420px] h-[270px] shrink-0 rounded-2xl object-cover"
              />
            ))}
          </div>
        </div>

        <div className="w-max -translate-x-1/3">
          <div
            ref={row2Ref}
            className="flex gap-3"
            style={{ willChange: 'transform', transform: 'translateX(200px)' }}
          >
            {ROW_2_TRIPLED.map((src, idx) => (
              <img
                key={`row2-${idx}`}
                src={src}
                alt={`Portfolio showcase ${idx + 1}`}
                loading="lazy"
                onError={(e) => handleImageError(e, src)}
                className="w-[420px] h-[270px] shrink-0 rounded-2xl object-cover"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
