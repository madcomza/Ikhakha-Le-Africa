import {useCallback, useEffect, useRef, useState} from 'react';
import {ChevronLeft, ChevronRight, Maximize2, Pause, Play, X} from 'lucide-react';
import {GALLERY_PHOTOS, type GalleryPhoto} from '../data/content';
import {SectionReveal} from './SectionReveal';

export function FieldGallerySection() {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const firstTrackRef = useRef<HTMLDivElement | null>(null);

  const [isAutoScrolling, setIsAutoScrolling] = useState(true);
  const [isHoveredOrFocused, setIsHoveredOrFocused] = useState(false);
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  // Respect prefers-reduced-motion on initial mount
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setIsAutoScrolling(false);
    }
  }, []);

  // Continuous gentle horizontal auto-scroll loop
  useEffect(() => {
    if (!isAutoScrolling || isHoveredOrFocused || activePhotoIndex !== null) {
      return;
    }

    let animationFrameId = 0;
    let lastTime = performance.now();
    const pixelsPerSecond = 34;

    const tick = (now: number) => {
      const elapsed = now - lastTime;
      lastTime = now;

      const container = scrollContainerRef.current;
      const firstTrack = firstTrackRef.current;

      if (container && firstTrack) {
        const trackWidth = firstTrack.scrollWidth;
        if (trackWidth > 0) {
          container.scrollLeft += (pixelsPerSecond * elapsed) / 1000;
          if (container.scrollLeft >= trackWidth) {
            container.scrollLeft -= trackWidth;
          }
        }
      }

      animationFrameId = window.requestAnimationFrame(tick);
    };

    animationFrameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(animationFrameId);
  }, [isAutoScrolling, isHoveredOrFocused, activePhotoIndex]);

  const scrollByStep = (direction: 'left' | 'right') => {
    const container = scrollContainerRef.current;
    const firstTrack = firstTrackRef.current;
    if (!container) return;

    const step = 360;
    if (direction === 'left') {
      if (container.scrollLeft < 40 && firstTrack) {
        container.scrollLeft += firstTrack.scrollWidth;
      }
      container.scrollBy({left: -step, behavior: 'smooth'});
    } else {
      container.scrollBy({left: step, behavior: 'smooth'});
    }
  };

  const closeLightbox = useCallback(() => {
    setActivePhotoIndex(null);
  }, []);

  const showPrevPhoto = useCallback(() => {
    setActivePhotoIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
    });
  }, []);

  const showNextPhoto = useCallback(() => {
    setActivePhotoIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % GALLERY_PHOTOS.length;
    });
  }, []);

  // Keyboard controls for Lightbox
  useEffect(() => {
    if (activePhotoIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrevPhoto();
      if (e.key === 'ArrowRight') showNextPhoto();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePhotoIndex, closeLightbox, showPrevPhoto, showNextPhoto]);

  const renderCard = (photo: GalleryPhoto, index: number, isDuplicate = false) => {
    const aspectClass =
      photo.orientation === 'landscape' ? 'w-[340px] sm:w-[380px]' : 'w-[240px] sm:w-[270px]';

    return (
      <figure
        key={isDuplicate ? `${photo.id}-dup` : photo.id}
        aria-hidden={isDuplicate ? 'true' : undefined}
        className={`shrink-0 ${aspectClass} bg-white border border-[#E2DDD3] flex flex-col group`}
      >
        <button
          type="button"
          tabIndex={isDuplicate ? -1 : 0}
          onClick={() => setActivePhotoIndex(index)}
          aria-label={`View larger image: ${photo.figure} — ${photo.title}`}
          className="relative h-[280px] sm:h-[320px] w-full overflow-hidden bg-[#EFECE5] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B6E43]"
        >
          <img
            src={photo.src}
            alt={`${photo.title} — ${photo.caption}`}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <span className="absolute bottom-3 right-3 inline-flex items-center justify-center w-8 h-8 bg-[#1A1918]/80 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-150">
            <Maximize2 className="w-3.5 h-3.5" />
          </span>
        </button>

        <figcaption className="p-4 border-t border-[#E2DDD3] flex-1 flex flex-col justify-between min-h-[112px]">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-medium text-[#7D5830] tabular-nums">
                {photo.figure}
              </span>
              <span className="text-[11px] font-medium text-[#524E48]">
                Nelson Mandela Bay
              </span>
            </div>
            <h3 className="mt-1.5 font-serif text-base font-semibold text-[#1A1918] leading-snug">
              {photo.title}
            </h3>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[#524E48] line-clamp-2">
            {photo.caption}
          </p>
        </figcaption>
      </figure>
    );
  };

  const activePhoto = activePhotoIndex !== null ? GALLERY_PHOTOS[activePhotoIndex] : null;

  return (
    <section
      id="gallery"
      className="bg-[#EFECE5]/60 py-16 lg:py-24 border-b border-[#E2DDD3]"
    >
      <SectionReveal>
        <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header + Scroll Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-8 border-b border-[#E2DDD3]">
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-[#7D5830]">
              Field Documentation · {GALLERY_PHOTOS.length} Photographs
            </p>
            <h2
              className="mt-2 font-serif text-3xl lg:text-4xl font-semibold text-[#1A1918] tracking-tight"
              style={{textWrap: 'balance'}}
            >
              Field Gallery: Patrollers in Action
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#524E48] max-w-2xl">
              Volunteers in reflective gear protecting learners, pedestrians, and daily
              commuters at zebra crossings and unlit intersections across our communities.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsAutoScrolling((prev) => !prev)}
              aria-pressed={isAutoScrolling}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-white border border-[#E2DDD3] hover:border-[#0B6E43] text-[#1A1918] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B6E43]"
            >
              {isAutoScrolling ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-[#0B6E43]" />
                  <span>Pause Scroll</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-[#0B6E43]" />
                  <span>Auto-Scroll</span>
                </>
              )}
            </button>

            <div className="flex items-center border border-[#E2DDD3] bg-white">
              <button
                type="button"
                onClick={() => scrollByStep('left')}
                aria-label="Scroll gallery left"
                className="w-11 h-10 inline-flex items-center justify-center text-[#1A1918] hover:bg-[#EFECE5] border-r border-[#E2DDD3] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B6E43]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByStep('right')}
                aria-label="Scroll gallery right"
                className="w-11 h-10 inline-flex items-center justify-center text-[#1A1918] hover:bg-[#EFECE5] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B6E43]"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Scrolling Filmstrip Rail */}
      <div
        className="mt-10 max-w-[1440px] mx-auto px-6"
        onMouseEnter={() => setIsHoveredOrFocused(true)}
        onMouseLeave={() => setIsHoveredOrFocused(false)}
        onFocusCapture={() => setIsHoveredOrFocused(true)}
        onBlurCapture={() => setIsHoveredOrFocused(false)}
      >
        <div
          ref={scrollContainerRef}
          tabIndex={0}
          aria-label="Horizontally scrollable gallery of community safety volunteers"
          className="gallery-scroll flex overflow-x-auto pb-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E43]"
        >
          {/* Primary Track */}
          <div ref={firstTrackRef} className="flex gap-5 pr-5 shrink-0">
            {GALLERY_PHOTOS.map((photo, idx) => renderCard(photo, idx, false))}
          </div>

          {/* Seamless Loop Track */}
          <div aria-hidden="true" className="flex gap-5 pr-5 shrink-0">
            {GALLERY_PHOTOS.map((photo, idx) => renderCard(photo, idx, true))}
          </div>
        </div>

        <div className="max-w-[1200px] mx-auto mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#524E48]">
          <span>
            Scroll horizontally, use arrow controls, or select any photograph to inspect full
            frame.
          </span>
          <span className="font-mono tabular-nums text-[#7D5830]">
            01 — {String(GALLERY_PHOTOS.length).padStart(2, '0')} Field Archive
          </span>
        </div>
      </div>
      </SectionReveal>

      {/* Full-View Lightbox Modal */}
      {activePhoto && activePhotoIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activePhoto.figure}: ${activePhoto.title}`}
          className="fixed inset-0 z-50 bg-[#1A1918]/90 flex items-center justify-center p-4 sm:p-6"
          onClick={closeLightbox}
        >
          <div
            className="bg-[#F8F7F4] border border-[#E2DDD3] max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[#E2DDD3] bg-white">
              <div className="flex items-center gap-3 text-xs">
                <span className="font-mono font-semibold text-[#7D5830] tabular-nums">
                  {activePhoto.figure} / {String(GALLERY_PHOTOS.length).padStart(2, '0')}
                </span>
                <span aria-hidden="true" className="text-[#524E48]">
                  ·
                </span>
                <span className="font-serif text-sm font-semibold text-[#1A1918] truncate">
                  {activePhoto.title}
                </span>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close photo viewer"
                className="w-10 h-10 inline-flex items-center justify-center text-[#1A1918] hover:bg-[#EFECE5] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-[#1A1918] flex items-center justify-center p-4 flex-1 min-h-0 overflow-hidden">
              <img
                src={activePhoto.src}
                alt={`${activePhoto.title} — ${activePhoto.caption}`}
                referrerPolicy="no-referrer"
                className="max-h-[64vh] w-auto max-w-full object-contain"
              />
            </div>

            <div className="px-5 py-4 bg-white border-t border-[#E2DDD3] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <p className="text-sm text-[#524E48] leading-relaxed">
                {activePhoto.caption}
              </p>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={showPrevPhoto}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold border border-[#E2DDD3] bg-[#F8F7F4] hover:border-[#0B6E43] text-[#1A1918] cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={showNextPhoto}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold border border-[#E2DDD3] bg-[#F8F7F4] hover:border-[#0B6E43] text-[#1A1918] cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
