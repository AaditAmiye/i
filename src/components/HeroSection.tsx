import React from 'react';
import { ChevronRight } from 'lucide-react';
import { APPLE_IMG, APPLE_MEDIA_A } from '../data/macbookData';
import { AppleVideo } from './AppleMedia';

interface HeroSectionProps {
  onOpenBuyModal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenBuyModal }) => {
  return (
    <section id="top" className="relative bg-black text-[#f5f5f7] overflow-hidden">
      {/* Apple India Instant Cashback & No Cost EMI Promo Ribbon */}
      <div className="bg-[#1d1d1f] border-b border-white/5">
        <div className="mx-auto max-w-[980px] px-4 py-3 text-center text-[12px] sm:text-[13px] leading-[1.4] text-[#f5f5f7]/90">
          <p>
            Get up to 6 months of No Cost EMI plus ₹15000 instant cashback on MacBook Pro with eligible cards.
            <a href="#footnotes" className="hover:underline text-[#f5f5f7]/80">
              ‡
            </a>{' '}
            <button
              type="button"
              onClick={onOpenBuyModal}
              className="inline-flex items-center text-[#2997ff] hover:underline font-normal cursor-pointer ml-0.5"
            >
              Buy
              <ChevronRight className="h-3.5 w-3.5 inline -ml-0.5" />
            </button>
          </p>
        </div>
      </div>

      {/* Main Cinematic Hero Stage */}
      <div className="relative mx-auto flex flex-col items-center justify-between pt-8 sm:pt-10 md:pt-12 pb-8 sm:pb-10 min-h-[calc(100svh-136px)] max-w-[1440px]">
        {/* Hero Copy Lockup */}
        <div className="animate-apple-fade relative z-20 flex flex-col items-center text-center px-5 max-w-[820px]">
          <h1 className="text-[19px] sm:text-[24px] md:text-[26px] font-semibold tracking-[-0.015em] text-[#f5f5f7]">
            MacBook Pro with PROLED XDR Display
          </h1>
          <p className="mt-1.5 sm:mt-2 text-[44px] sm:text-[60px] md:text-[72px] leading-[1.04] font-semibold tracking-[-0.03em] text-gradient-proled">
            A screen come true.
          </p>
        </div>

        {/* Full-Width Hero Video / Endframe Showcase */}
        <div className="relative w-full max-w-[1280px] mx-auto -mt-1 sm:-mt-2 px-2 sm:px-6 flex items-center justify-center">
          <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-[430px] sm:max-h-[460px] xl:max-h-[500px] overflow-hidden rounded-none sm:rounded-2xl">
            <AppleVideo
              src={`${APPLE_MEDIA_A}/welcome/large.mp4`}
              mobileSrc={`${APPLE_MEDIA_A}/welcome/small.mp4`}
              poster={`${APPLE_IMG}/media-hero/hero_endframe__cbmuy7bc28r6_large.jpg`}
              alt="MacBook Pro with PROLED XDR Display, space black colour, screen shows high-contrast videos before a hand swipes to reveal Pro artwork"
              className="w-full h-full object-contain sm:object-cover"
              autoPlayInView
              showControls
            />
            {/* Subtle edge blend into pure black */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black via-black/40 to-transparent" />
          </div>
        </div>

        {/* Bottom Pricing & Primary CTA Lockup */}
        <div className="animate-apple-fade relative z-20 mt-3 sm:mt-2 flex flex-col items-center text-center px-5">
          <button
            type="button"
            onClick={onOpenBuyModal}
            className="rounded-full bg-[#0071e3] px-6 py-2.5 text-[17px] font-normal text-white hover:bg-[#0077ed] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2997ff]"
          >
            Buy
          </button>
          <p className="mt-4 text-[15px] sm:text-[17px] font-semibold tracking-[-0.01em] text-[#f5f5f7] tabular-nums">
            From ₹349900.00
            <a href="#footnotes" className="text-[#86868b] hover:underline font-normal">
              *
            </a>{' '}
            <span className="block sm:inline font-normal text-[#a1a1a6]">
              or ₹55817.00/mo. for 6 mo.
              <a href="#footnotes" className="hover:underline">
                ‡
              </a>
            </span>
          </p>
        </div>
      </div>
    </section>
  );
};
