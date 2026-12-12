import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Plus, X } from 'lucide-react';
import { APPLE_IMG, APPLE_MEDIA_A, PRODUCT_VIEWER_CHAPTERS } from '../data/macbookData';
import { AppleImage, AppleVideo } from './AppleMedia';
import { Reveal } from './Reveal';

interface ProductViewerSectionProps {
  onOpenCompareModal: () => void;
}

export const ProductViewerSection: React.FC<ProductViewerSectionProps> = ({
  onOpenCompareModal,
}) => {
  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<'space-black' | 'silver'>('space-black');

  const selectedIndex = PRODUCT_VIEWER_CHAPTERS.findIndex((c) => c.id === selectedChapterId);
  const activeChapter = selectedIndex >= 0 ? PRODUCT_VIEWER_CHAPTERS[selectedIndex] : null;

  const navigateChapter = (delta: number) => {
    if (selectedIndex < 0) {
      setSelectedChapterId(PRODUCT_VIEWER_CHAPTERS[0].id);
      return;
    }
    const next =
      (selectedIndex + delta + PRODUCT_VIEWER_CHAPTERS.length) %
      PRODUCT_VIEWER_CHAPTERS.length;
    setSelectedChapterId(PRODUCT_VIEWER_CHAPTERS[next].id);
  };

  const colorImage =
    selectedColor === 'space-black'
      ? `${APPLE_IMG}/product-viewer/pv_colors_spaceblack__f7rjyt5tgqmy_large.jpg`
      : `${APPLE_IMG}/product-viewer/pv_colors_silver__e9u5y7p26te2_large.jpg`;

  return (
    <section
      id="design"
      aria-labelledby="design-heading"
      className="bg-black text-[#f5f5f7] py-24 sm:py-32 md:py-40 overflow-hidden"
    >
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
        {/* Eyebrow + Headline + Intro */}
        <Reveal className="max-w-[840px] mb-12 sm:mb-16">
          <h2 id="design-heading" className="text-[19px] sm:text-[21px] font-semibold text-[#f5f5f7]">
            Design
          </h2>
          <p className="mt-3 text-[40px] sm:text-[60px] md:text-[72px] leading-[1.05] font-semibold tracking-[-0.025em] text-white">
            Everything to see here.
          </p>
          <p className="mt-6 text-[18px] sm:text-[21px] leading-[1.45] font-medium text-[#86868b] max-w-[740px]">
            Introducing MacBook Pro with PROLED XDR Display. Featuring a groundbreaking tandem OLED display with Touch,
            Dynamic Island, a redesigned thermal system, an enhanced audio system and slimmer display borders — all in a
            lighter design. It’s the pinnacle of pro.
          </p>
        </Reveal>

        {/* Interactive Apple Product Viewer Canvas */}
        <div
          role="region"
          aria-label="product viewer"
          className="relative overflow-hidden rounded-[28px] bg-[#0b0b0c] border border-white/10 min-h-[540px] sm:min-h-[640px] md:min-h-[700px] flex flex-col lg:flex-row"
        >
          {/* Left Floating Chapter Selector Rail (Desktop) & Horizontal Pills + Detail Card (Mobile) */}
          <div className="relative z-20 flex flex-col justify-center p-5 sm:p-8 lg:w-[370px] shrink-0 order-2 lg:order-1">
            <div className="flex items-center lg:items-stretch lg:flex-col gap-2.5 overflow-x-auto lg:overflow-visible no-scrollbar pb-1 lg:pb-0">
              {PRODUCT_VIEWER_CHAPTERS.map((chapter) => {
                const isOpen = selectedChapterId === chapter.id;
                return (
                  <div key={chapter.id} className="shrink-0 lg:shrink">
                    {/* Mobile pill button (always stays compact in horizontal strip) */}
                    <button
                      type="button"
                      onClick={() => setSelectedChapterId(isOpen ? null : chapter.id)}
                      aria-expanded={isOpen}
                      className={`inline-flex lg:hidden items-center gap-2 rounded-full px-4 py-2.5 text-[14px] font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                        isOpen
                          ? 'bg-white text-[#1d1d1f] border-white'
                          : 'apple-glass-pill text-[#f5f5f7] border-white/10 hover:bg-white/15'
                      }`}
                    >
                      <span
                        className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                          isOpen ? 'border-[#1d1d1f]/30' : 'border-white/40'
                        }`}
                      >
                        {isOpen ? <X className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                      </span>
                      <span>{chapter.label}</span>
                    </button>

                    {/* Desktop inline pill or expanded card */}
                    <div className="hidden lg:block">
                      {!isOpen ? (
                        <button
                          type="button"
                          onClick={() => setSelectedChapterId(chapter.id)}
                          aria-expanded={false}
                          className="inline-flex items-center gap-2.5 rounded-full apple-glass-pill px-4 py-2.5 text-[14px] font-medium text-[#f5f5f7] border border-white/10 hover:bg-white/15 transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <span className="flex h-5 w-5 items-center justify-center rounded-full border border-white/40">
                            <Plus className="h-3 w-3" />
                          </span>
                          <span>{chapter.label}</span>
                        </button>
                      ) : (
                        <div className="animate-apple-fade w-full rounded-[22px] apple-glass-pill p-5 border border-white/15 text-left">
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-[15px] leading-[1.45] text-[#f5f5f7]">
                              <strong className="font-semibold text-white">{chapter.title}</strong>{' '}
                              <span className="text-[#c7c7cc]">
                                {chapter.body}
                                {chapter.isColorChapter && (
                                  <strong className="text-white font-semibold">
                                    {' '}
                                    {selectedColor === 'space-black' ? 'Space Black' : 'Silver'}.
                                  </strong>
                                )}
                              </span>
                            </p>
                            <button
                              type="button"
                              onClick={() => setSelectedChapterId(null)}
                              aria-label={`Close ${chapter.label} details`}
                              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-white/80 hover:bg-white/20 hover:text-white cursor-pointer"
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          {chapter.isColorChapter && (
                            <div className="mt-4 flex items-center gap-3 pt-3 border-t border-white/10">
                              <button
                                type="button"
                                onClick={() => setSelectedColor('space-black')}
                                aria-label="Space Black"
                                aria-pressed={selectedColor === 'space-black'}
                                className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-[12px] font-medium transition-all cursor-pointer ${
                                  selectedColor === 'space-black'
                                    ? 'bg-white/20 text-white ring-2 ring-[#2997ff]'
                                    : 'bg-white/5 text-[#a1a1a6] hover:text-white'
                                }`}
                              >
                                <span className="h-4 w-4 rounded-full bg-[#2e2c2f] border border-white/30" />
                                Space Black
                              </button>
                              <button
                                type="button"
                                onClick={() => setSelectedColor('silver')}
                                aria-label="Silver"
                                aria-pressed={selectedColor === 'silver'}
                                className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-[12px] font-medium transition-all cursor-pointer ${
                                  selectedColor === 'silver'
                                    ? 'bg-white/20 text-white ring-2 ring-[#2997ff]'
                                    : 'bg-white/5 text-[#a1a1a6] hover:text-white'
                                }`}
                              >
                                <span className="h-4 w-4 rounded-full bg-[#e3e4e6] border border-black/20" />
                                Silver
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Mobile Expanded Chapter Card (full-width below pills, zero clipping) */}
            {activeChapter && (
              <div className="lg:hidden animate-apple-fade mt-4 w-full rounded-[22px] apple-glass-pill p-5 border border-white/15 text-left">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-[15px] leading-[1.45] text-[#f5f5f7]">
                    <strong className="font-semibold text-white">{activeChapter.title}</strong>{' '}
                    <span className="text-[#c7c7cc]">
                      {activeChapter.body}
                      {activeChapter.isColorChapter && (
                        <strong className="text-white font-semibold">
                          {' '}
                          {selectedColor === 'space-black' ? 'Space Black' : 'Silver'}.
                        </strong>
                      )}
                    </span>
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedChapterId(null)}
                    aria-label={`Close ${activeChapter.label} details`}
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-white/80 hover:bg-white/20 hover:text-white cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>

                {activeChapter.isColorChapter && (
                  <div className="mt-4 flex items-center gap-3 pt-3 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => setSelectedColor('space-black')}
                      aria-label="Space Black"
                      aria-pressed={selectedColor === 'space-black'}
                      className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-[12px] font-medium transition-all cursor-pointer ${
                        selectedColor === 'space-black'
                          ? 'bg-white/20 text-white ring-2 ring-[#2997ff]'
                          : 'bg-white/5 text-[#a1a1a6] hover:text-white'
                      }`}
                    >
                      <span className="h-4 w-4 rounded-full bg-[#2e2c2f] border border-white/30" />
                      Space Black
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedColor('silver')}
                      aria-label="Silver"
                      aria-pressed={selectedColor === 'silver'}
                      className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-[12px] font-medium transition-all cursor-pointer ${
                        selectedColor === 'silver'
                          ? 'bg-white/20 text-white ring-2 ring-[#2997ff]'
                          : 'bg-white/5 text-[#a1a1a6] hover:text-white'
                      }`}
                    >
                      <span className="h-4 w-4 rounded-full bg-[#e3e4e6] border border-black/20" />
                      Silver
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Up/Down Chapter Controls when a chapter is open */}
            {activeChapter && (
              <div className="hidden lg:flex items-center gap-2 mt-4">
                <button
                  type="button"
                  onClick={() => navigateChapter(-1)}
                  aria-label="Previous product feature"
                  className="flex h-9 w-9 items-center justify-center rounded-full apple-glass-pill border border-white/10 text-white/80 hover:text-white cursor-pointer"
                >
                  <ChevronUp className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigateChapter(1)}
                  aria-label="Next product feature"
                  className="flex h-9 w-9 items-center justify-center rounded-full apple-glass-pill border border-white/10 text-white/80 hover:text-white cursor-pointer"
                >
                  <ChevronDown className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>

          {/* Right / Full-Stage Product Visual */}
          <div className="relative flex-1 min-h-[340px] sm:min-h-[460px] lg:min-h-full order-1 lg:order-2 flex items-center justify-center">
            {!activeChapter ? (
              <div key="pv-hero" className="animate-apple-fade w-full h-full flex items-center justify-center">
                <AppleVideo
                  src={`${APPLE_MEDIA_A}/pv-hero/large.mp4`}
                  poster={`${APPLE_IMG}/product-viewer/pv_hero_endframe__ev2jr6qhkh0m_large.jpg`}
                  alt="MacBook Pro with PROLED XDR Display spinning to reveal glowing Pro stripes on screen"
                  className="w-full h-full object-cover"
                  autoPlayInView
                  showControls
                />
              </div>
            ) : activeChapter.video ? (
              <div key={activeChapter.id} className="animate-apple-fade w-full h-full flex items-center justify-center">
                <AppleVideo
                  src={activeChapter.video}
                  poster={activeChapter.image || ''}
                  alt={activeChapter.alt}
                  className="w-full h-full object-cover"
                  autoPlayInView
                  showControls
                />
              </div>
            ) : (
              <div
                key={activeChapter.isColorChapter ? `color-${selectedColor}` : activeChapter.id}
                className="animate-apple-fade w-full h-full flex items-center justify-center"
              >
                <AppleImage
                  src={activeChapter.isColorChapter ? colorImage : activeChapter.image || ''}
                  alt={activeChapter.alt}
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </div>
            )}
          </div>
        </div>

        {/* Compare MacBook Pro Models Pill Trigger */}
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={onOpenCompareModal}
            className="inline-flex items-center gap-3 rounded-full bg-[#1d1d1f] hover:bg-[#2a2a2e] border border-white/10 px-6 py-3.5 text-[16px] sm:text-[17px] font-medium text-[#f5f5f7] transition-colors cursor-pointer"
          >
            <span>Compare MacBook Pro models</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0071e3] text-white">
              <Plus className="h-4 w-4" strokeWidth={2.4} />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};
