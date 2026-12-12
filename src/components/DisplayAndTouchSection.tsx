import React, { useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  APPLE_IMG,
  APPLE_MEDIA_B,
  DISPLAY_GALLERY_CARDS,
  DISPLAY_STATS,
  TOUCH_CARDS,
  TOUCH_GESTURES,
} from '../data/macbookData';
import { AppleImage, AppleVideo } from './AppleMedia';
import { Reveal } from './Reveal';

export const DisplayAndTouchSection: React.FC = () => {
  const displayGalleryRef = useRef<HTMLDivElement | null>(null);
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const scrollGallery = (dir: number) => {
    const el = displayGalleryRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.min(540, el.clientWidth * 0.8), behavior: 'smooth' });
  };

  return (
    <>
      {/* SECTION 4: PROLED XDR DISPLAY */}
      <section
        id="display"
        aria-labelledby="display-heading"
        className="bg-black text-[#f5f5f7] pt-16 sm:pt-24 pb-24 sm:pb-36 overflow-hidden"
      >
        {/* Dramatic PROLED XDR Statement Banner */}
        <div className="mx-auto max-w-[1260px] px-5 sm:px-8 text-center mb-16 sm:mb-24">
          <Reveal>
            <p className="text-[48px] sm:text-[84px] md:text-[116px] leading-none font-semibold tracking-[-0.04em] text-gradient-proled select-none">
              PROLED XDR
            </p>
          </Reveal>
        </div>

        {/* Display Eyebrow + Copy + Technical Paper Link */}
        <div className="mx-auto max-w-[1060px] px-5 sm:px-8">
          <Reveal className="max-w-[820px]">
            <h2 id="display-heading" className="text-[19px] sm:text-[21px] font-semibold text-[#f5f5f7]">
              PROLED XDR Display
            </h2>
            <p className="mt-3 text-[40px] sm:text-[60px] md:text-[72px] leading-[1.05] font-semibold tracking-[-0.025em] text-white">
              Brilliance within reach.
            </p>
            <p className="mt-6 text-[18px] sm:text-[21px] leading-[1.45] font-medium text-[#86868b]">
              PROLED XDR combines breakthrough tandem OLED technology with advanced algorithms in the display engine,
              delivering Extreme Dynamic Range and stunning visual fidelity for the ultimate front-of-screen
              performance. As a reference-calibre display, it delivers outstanding precision for filmmaking, design and
              even medical imaging.
              <sup className="text-[12px]">6</sup> With unparalleled brightness and contrast, deeper blacks and an
              exceptionally wide colour gamut, you’ll immediately see why it’s the world’s best laptop display.
            </p>
            <a
              href="https://www.apple.com/in/macbook-pro/proled-xdr-display/pdf/PROLED_XDR_Display_Technical_Paper.pdf"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-1.5 text-[17px] font-normal text-[#2997ff] hover:underline"
            >
              <span>View the PROLED XDR Display Technical Paper (PDF)</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>

        {/* Interactive Cursor-Illuminated Tandem OLED Diode Hero */}
        <div className="mx-auto max-w-[1260px] px-5 sm:px-8 mt-14 sm:mt-20">
          <div
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = ((e.clientX - rect.left) / rect.width) * 100;
              const y = ((e.clientY - rect.top) / rect.height) * 100;
              setCursorPos({ x, y, active: true });
            }}
            onMouseLeave={() => setCursorPos((prev) => ({ ...prev, active: false }))}
            className="relative overflow-hidden rounded-[28px] bg-[#08080a] border border-white/10"
          >
            <AppleImage
              src={`${APPLE_IMG}/display/display_hero__yusiu2eockyq_large.jpg`}
              alt="MacBook Pro with PROLED XDR Display showing vivid high-contrast imagery illuminating the keyboard"
              className="w-full h-[300px] sm:h-[520px] md:h-[640px] object-cover"
            />
            {/* Interactive Diode Illumination Overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 proled-diode-grid transition-opacity duration-300"
              style={{
                opacity: cursorPos.active ? 0.9 : 0.2,
                backgroundImage: `radial-gradient(circle 220px at ${cursorPos.x}% ${cursorPos.y}%, rgba(92, 184, 255, 0.22), transparent 70%), radial-gradient(rgba(255,255,255,0.16) 1px, transparent 1px)`,
              }}
            />
          </div>

          {/* Strength in Numbers — 6 Key PROLED XDR Metrics */}
          <div className="mt-16 sm:mt-24">
            <p className="text-[24px] sm:text-[32px] font-semibold tracking-[-0.02em] text-white mb-10">
              Strength in numbers.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10 border-t border-white/15 pt-10">
              {DISPLAY_STATS.map((stat) => (
                <figure key={stat.value} className="flex flex-col">
                  {stat.pre ? (
                    <span className="text-[14px] font-medium text-[#86868b] mb-1">{stat.pre}</span>
                  ) : (
                    <span className="text-[14px] font-medium text-transparent mb-1 select-none" aria-hidden="true">
                      &nbsp;
                    </span>
                  )}
                  <span className="text-[32px] sm:text-[40px] leading-[1.08] font-semibold tracking-[-0.025em] text-gradient-stat tabular-nums">
                    {stat.value}
                  </span>
                  <figcaption className="mt-2 text-[15px] text-[#86868b]">
                    {stat.sub}
                    {stat.footnote && <sup className="text-[11px] ml-0.5">{stat.footnote}</sup>}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>

        {/* 5-Card Horizontal PROLED XDR Feature Gallery */}
        <div className="mt-20 sm:mt-28">
          <div
            ref={displayGalleryRef}
            role="list"
            aria-label="PROLED XDR Display gallery"
            className="flex gap-5 sm:gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory px-5 sm:px-8 lg:px-[max(2rem,calc((100vw-1260px)/2+2rem))] pb-4"
          >
            {DISPLAY_GALLERY_CARDS.map((card) => (
              <article
                key={card.id}
                role="listitem"
                className="snap-start shrink-0 w-[86vw] sm:w-[540px] md:w-[680px] rounded-[28px] bg-[#161617] border border-white/10 overflow-hidden flex flex-col justify-between"
              >
                <div className="aspect-[16/10] w-full bg-black overflow-hidden relative">
                  {card.video ? (
                    <AppleVideo
                      src={card.video}
                      poster={card.image}
                      alt={card.alt}
                      className="w-full h-full object-cover"
                      autoPlayInView
                      showControls
                    />
                  ) : (
                    <AppleImage
                      src={card.image}
                      alt={card.alt}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <div className="p-6 sm:p-8">
                  <h3 className="text-[19px] sm:text-[21px] font-semibold text-white">
                    {card.heading}
                  </h3>
                  <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.52] text-[#a1a1a6]">
                    {card.copy}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Carousel Prev / Next Controls */}
          <div className="mx-auto max-w-[1260px] px-5 sm:px-8 mt-5 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => scrollGallery(-1)}
              aria-label="Previous PROLED XDR card"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1d1d1f] text-[#f5f5f7] hover:bg-[#2c2c2e] border border-white/10 transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollGallery(1)}
              aria-label="Next PROLED XDR card"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1d1d1f] text-[#f5f5f7] hover:bg-[#2c2c2e] border border-white/10 transition-colors cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 5: TOUCH */}
      <section
        id="touch"
        aria-labelledby="touch-heading"
        className="bg-black text-[#f5f5f7] py-20 sm:py-32 border-t border-white/10 overflow-hidden"
      >
        <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
          <Reveal className="max-w-[820px]">
            <h2 id="touch-heading" className="text-[19px] sm:text-[21px] font-semibold text-[#f5f5f7]">
              Touch
            </h2>
            <p className="mt-3 text-[40px] sm:text-[60px] md:text-[72px] leading-[1.05] font-semibold tracking-[-0.025em] text-white">
              Magic on tap.
            </p>
            <p className="mt-6 text-[18px] sm:text-[21px] leading-[1.45] font-medium text-[#86868b]">
              Thoughtfully designed for Mac, Touch introduces a whole new way to interact with your work. The Touch
              sensor is built directly into the display panel — not layered on top of it — reducing latency so you feel
              like you’re touching the content itself. Everyday experiences like scrolling and pinching to zoom feel
              natural and responsive. And new, intuitive interactions let you do even more, like manipulating 3D objects
              or playing virtual instruments.
            </p>
          </Reveal>

          {/* Touch Hero Video */}
          <div className="mt-12 sm:mt-16 overflow-hidden rounded-[28px] bg-[#0b0b0c] border border-white/10 aspect-[16/9] max-h-[650px]">
            <AppleVideo
              src={`${APPLE_MEDIA_B}/touch/large.mp4`}
              poster={`${APPLE_IMG}/touch/touch_hero_endframe__bnpko8lmp17m_large.jpg`}
              alt="MacBook Pro with PROLED XDR Display revealing Logic Pro workflow with hands interacting via Touch"
              className="w-full h-full object-cover"
              autoPlayInView
              showControls
            />
          </div>

          {/* Scroll. Zoom. Draw. 3-Column Icon Callouts */}
          <div className="mt-14 sm:mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
            {TOUCH_GESTURES.map((g) => (
              <div key={g.title} className="flex flex-col items-start rounded-2xl bg-[#161617] border border-white/10 p-6 sm:p-7">
                <AppleImage
                  src={g.icon}
                  alt={g.title}
                  className="h-11 w-11 object-contain mb-5"
                />
                <h3 className="text-[20px] font-semibold text-white">{g.title}</h3>
                <p className="mt-2 text-[15px] leading-[1.5] text-[#a1a1a6]">{g.copy}</p>
              </div>
            ))}
          </div>

          {/* 2-Column Touch Workflow & Everyday Cards */}
          <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {TOUCH_CARDS.map((card) => (
              <article
                key={card.title}
                className="overflow-hidden rounded-[28px] bg-[#161617] border border-white/10 flex flex-col"
              >
                <div className="aspect-[16/10] w-full bg-black overflow-hidden">
                  <AppleImage
                    src={card.image}
                    alt={card.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 sm:p-8 flex-1">
                  <h3 className="text-[21px] font-semibold text-white">{card.title}</h3>
                  <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.52] text-[#a1a1a6]">{card.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
