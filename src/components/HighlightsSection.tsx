import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, PlayCircle, RotateCcw } from 'lucide-react';
import { HIGHLIGHT_SLIDES } from '../data/macbookData';
import { wrapGalleryIndex } from '../utils/macbookLogic';
import { AppleImage, AppleVideo } from './AppleMedia';

interface HighlightsSectionProps {
  onOpenFilmModal: () => void;
}

export const HighlightsSection: React.FC<HighlightsSectionProps> = ({ onOpenFilmModal }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [hasCompletedCycle, setHasCompletedCycle] = useState(false);

  const activeSlide = HIGHLIGHT_SLIDES[activeIndex];

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = window.setTimeout(() => {
      if (activeIndex >= HIGHLIGHT_SLIDES.length - 1) {
        setIsAutoPlaying(false);
        setHasCompletedCycle(true);
      } else {
        setActiveIndex((prev) => Math.min(prev + 1, HIGHLIGHT_SLIDES.length - 1));
      }
    }, 6500);
    return () => window.clearTimeout(timer);
  }, [activeIndex, isAutoPlaying]);

  const handleSelectSlide = (index: number) => {
    setActiveIndex(index);
    setHasCompletedCycle(false);
  };

  const handleTogglePlay = () => {
    if (hasCompletedCycle) {
      setActiveIndex(0);
      setHasCompletedCycle(false);
      setIsAutoPlaying(true);
    } else {
      setIsAutoPlaying((prev) => !prev);
    }
  };

  return (
    <section
      id="highlights"
      aria-labelledby="highlights-heading"
      className="bg-[#101010] text-[#f5f5f7] py-20 sm:py-28 md:py-36 overflow-hidden"
    >
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-14">
          <h2
            id="highlights-heading"
            className="text-[32px] sm:text-[48px] md:text-[56px] leading-[1.07] font-semibold tracking-[-0.025em] text-[#f5f5f7]"
          >
            Get the highlights.
          </h2>
          <button
            type="button"
            onClick={onOpenFilmModal}
            className="inline-flex items-center gap-2 text-[17px] sm:text-[21px] font-normal text-[#2997ff] hover:underline self-start sm:self-auto cursor-pointer whitespace-nowrap"
          >
            <span>Watch the film</span>
            <PlayCircle className="h-5 w-5" strokeWidth={1.8} />
          </button>
        </div>

        {/* Highlight Card Stage */}
        <div className="relative">
          <div className="relative overflow-hidden rounded-[24px] sm:rounded-[28px] bg-black border border-white/10 min-h-[460px] sm:min-h-[580px] md:min-h-[660px] flex flex-col justify-between">
            <div
              key={activeSlide.id}
              className="animate-apple-fade relative w-full h-full min-h-[460px] sm:min-h-[580px] md:min-h-[660px]"
            >
              {/* Media Layer */}
              <div className="absolute inset-0">
                {activeSlide.videoLarge ? (
                  <AppleVideo
                    src={activeSlide.videoLarge}
                    mobileSrc={activeSlide.videoSmall}
                    poster={activeSlide.poster}
                    alt={activeSlide.alt}
                    className="w-full h-full object-cover"
                    active={isAutoPlaying}
                    autoPlayInView
                    loop={false}
                  />
                ) : (
                  <AppleImage
                    src={activeSlide.poster}
                    alt={activeSlide.alt}
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                )}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-black/80 via-black/35 to-transparent" />
              </div>

              {/* Top-Left Editorial Caption */}
              <div
                role="tabpanel"
                aria-label={activeSlide.tabLabel}
                className="relative z-10 p-6 sm:p-10 md:p-12 max-w-[540px]"
              >
                <p className="text-[21px] sm:text-[26px] md:text-[28px] leading-[1.18] font-semibold tracking-[-0.015em] text-white">
                  {activeSlide.caption}
                  {activeSlide.footnote && (
                    <sup className="text-[13px] font-normal ml-0.5 text-white/80">{activeSlide.footnote}</sup>
                  )}
                </p>
              </div>
            </div>

            {/* Left / Right Subtle Arrow Controls */}
            <button
              type="button"
              onClick={() => handleSelectSlide(wrapGalleryIndex(activeIndex, -1, HIGHLIGHT_SLIDES.length))}
              aria-label="Previous highlight"
              className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 h-11 w-11 items-center justify-center rounded-full apple-glass-pill text-white/90 hover:text-white border border-white/10 transition-opacity cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => handleSelectSlide(wrapGalleryIndex(activeIndex, 1, HIGHLIGHT_SLIDES.length))}
              aria-label="Next highlight"
              className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 h-11 w-11 items-center justify-center rounded-full apple-glass-pill text-white/90 hover:text-white border border-white/10 transition-opacity cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Apple Signature Floating Pill Navigation & Play/Pause Control */}
          <div className="mt-8 flex items-center justify-center gap-3">
            <div
              role="tablist"
              aria-label="Highlights tablist"
              className="flex items-center gap-2.5 rounded-full apple-glass-pill px-5 py-3.5 border border-white/10"
            >
              {HIGHLIGHT_SLIDES.map((slide, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-label={slide.tabLabel}
                    onClick={() => handleSelectSlide(idx)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      selected ? 'w-10 bg-white' : 'w-2 bg-white/40 hover:bg-white/70'
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleTogglePlay}
              aria-label={
                hasCompletedCycle
                  ? 'Replay highlights gallery'
                  : isAutoPlaying
                  ? 'Pause highlights gallery'
                  : 'Play highlights gallery'
              }
              className="flex h-[46px] w-[46px] items-center justify-center rounded-full apple-glass-pill text-white border border-white/10 hover:bg-white/20 transition-colors cursor-pointer"
            >
              {hasCompletedCycle ? (
                <RotateCcw className="h-4 w-4" />
              ) : isAutoPlaying ? (
                <Pause className="h-4 w-4 fill-current" />
              ) : (
                <Play className="h-4 w-4 fill-current ml-0.5" />
              )}
            </button>
          </div>

          {/* Active Slide Label Strip (Mobile-Friendly Quick Switcher) */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[12px] sm:text-[13px] text-[#86868b]">
            {HIGHLIGHT_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => handleSelectSlide(idx)}
                className={`transition-colors cursor-pointer whitespace-nowrap ${
                  idx === activeIndex ? 'text-white font-medium' : 'hover:text-white/80'
                }`}
              >
                {slide.tabLabel}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
