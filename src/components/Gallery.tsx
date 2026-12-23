import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/salonData';
import { Reveal } from './Reveal';
import { SalonImage } from './SalonImage';

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((current) =>
      current === null
        ? null
        : (current - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? null : (current + 1) % GALLERY_ITEMS.length
    );
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') showPrev();
      if (event.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section
      id="gallery"
      className="bg-[#F8F5EF] text-[#1C1815] py-20 sm:py-28 lg:py-32 border-b border-[#DDD5C7]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#DDD5C7]">
          <div className="max-w-2xl">
            <p className="text-[13px] tracking-[0.05em] text-[#7D6226] mb-4">
              04. Gallery
            </p>
            <h2 className="font-serif text-[clamp(2.1rem,3.8vw,3.3rem)] leading-[1.1] font-normal text-[#141210]">
              Inside HBH Unisex Salon.
            </h2>
          </div>
          <p className="text-[14px] leading-[1.65] text-[#5C554C] max-w-[40ch]">
            Real photography of the HBH salon interior, styling stations, backlit
            mirrors, reception, and client lounge. Click any photograph to inspect.
          </p>
        </Reveal>

        {/* Row 1: Editorial wide anchor + two balanced landscape studies */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <Reveal className="lg:col-span-7">
            <button
              type="button"
              onClick={() => setActiveIndex(0)}
              className="group block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D6226] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F8F5EF]"
              aria-label={`View ${GALLERY_ITEMS[0].caption} in full size`}
            >
              <div className="relative">
                <SalonImage
                  src={GALLERY_ITEMS[0].src}
                  alt={GALLERY_ITEMS[0].alt}
                  containerClassName="aspect-[16/11] w-full bg-[#EFEAE0]"
                  className="hbh-photo-tone transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-4 right-4 h-10 w-10 bg-[#141210]/75 text-[#F8F5EF] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  <Expand className="h-4 w-4" />
                </span>
              </div>
              <div className="mt-3.5 flex items-baseline justify-between gap-4">
                <p className="font-serif text-[21px] text-[#141210]">
                  {GALLERY_ITEMS[0].caption}
                </p>
                <span className="text-[12px] text-[#7D6226] tabular-nums">01</span>
              </div>
              <p className="mt-0.5 text-[13px] text-[#5C554C]">
                {GALLERY_ITEMS[0].detail}
              </p>
            </button>
          </Reveal>

          <div className="lg:col-span-5 flex flex-col gap-6 lg:gap-8">
            {[GALLERY_ITEMS[1], GALLERY_ITEMS[2]].map((item, idx) => (
              <Reveal key={item.id} delayMs={(idx + 1) * 70}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx + 1)}
                  className="group block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D6226] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F8F5EF]"
                  aria-label={`View ${item.caption} in full size`}
                >
                  <div className="relative">
                    <SalonImage
                      src={item.src}
                      alt={item.alt}
                      containerClassName="aspect-[16/10] w-full bg-[#EFEAE0]"
                      className="hbh-photo-tone transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute bottom-3 right-3 h-9 w-9 bg-[#141210]/75 text-[#F8F5EF] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    >
                      <Expand className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <div className="mt-3 flex items-baseline justify-between gap-4">
                    <p className="font-serif text-[20px] text-[#141210]">
                      {item.caption}
                    </p>
                    <span className="text-[12px] text-[#7D6226] tabular-nums">
                      0{idx + 2}
                    </span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Row 2: Three tall editorial detail crops derived strictly from real HBH photos */}
        <div className="mt-10 lg:mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8">
          {GALLERY_ITEMS.slice(3).map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 70}>
              <button
                type="button"
                onClick={() => setActiveIndex(idx + 3)}
                className="group block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D6226] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F8F5EF]"
                aria-label={`View ${item.caption} in full size`}
              >
                <div className="relative">
                  <SalonImage
                    src={item.src}
                    alt={item.alt}
                    containerClassName="aspect-[4/5] w-full bg-[#EFEAE0]"
                    className="hbh-photo-tone transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3 right-3 h-9 w-9 bg-[#141210]/75 text-[#F8F5EF] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-4">
                  <p className="font-serif text-[20px] text-[#141210]">
                    {item.caption}
                  </p>
                  <span className="text-[12px] text-[#7D6226] tabular-nums">
                    0{idx + 4}
                  </span>
                </div>
                <p className="mt-0.5 text-[13px] text-[#5C554C]">
                  {item.detail}
                </p>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeItem.caption} photograph`}
          className="fixed inset-0 z-50 bg-[#141210]/96 text-[#F8F5EF] flex flex-col justify-between p-5 sm:p-8"
          onClick={closeLightbox}
        >
          {/* Top controls */}
          <div
            className="flex items-center justify-between gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="text-[13px] text-[#C9AD66] tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(GALLERY_ITEMS.length).padStart(2, '0')}
            </span>

            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close photograph viewer"
              className="h-11 w-11 border border-white/20 hover:border-[#C9AD66] text-[#F8F5EF] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C9AD66]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Image viewer */}
          <div
            className="relative flex-1 min-h-0 flex items-center justify-center my-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={showPrev}
              aria-label="Previous photograph"
              className="absolute left-0 sm:left-2 z-10 h-11 w-11 bg-[#141210]/80 border border-white/20 hover:border-[#C9AD66] text-[#F8F5EF] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C9AD66]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <img
              src={activeItem.src}
              alt={activeItem.alt}
              className="max-h-full max-w-[88vw] sm:max-w-[78vw] object-contain"
            />

            <button
              type="button"
              onClick={showNext}
              aria-label="Next photograph"
              className="absolute right-0 sm:right-2 z-10 h-11 w-11 bg-[#141210]/80 border border-white/20 hover:border-[#C9AD66] text-[#F8F5EF] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C9AD66]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Caption bar */}
          <div
            className="text-center max-w-2xl mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="font-serif text-[24px] text-[#F8F5EF]">
              {activeItem.caption}
            </p>
            <p className="mt-1 text-[13px] text-[#B8AFA0]">
              {activeItem.detail}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
