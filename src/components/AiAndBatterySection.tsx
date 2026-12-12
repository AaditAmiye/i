import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { APPLE_IMG, SIRI_AI_CARDS } from '../data/macbookData';
import { AppleImage } from './AppleMedia';
import { Reveal } from './Reveal';

export const AiAndBatterySection: React.FC = () => {
  const siriScrollRef = useRef<HTMLDivElement | null>(null);

  const scrollSiri = (dir: number) => {
    const el = siriScrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.min(440, el.clientWidth * 0.8), behavior: 'smooth' });
  };

  return (
    <>
      {/* SECTION 8: AI & APPLE INTELLIGENCE */}
      <section
        id="ai"
        aria-labelledby="ai-heading"
        className="bg-black text-[#f5f5f7] py-20 sm:py-32 border-t border-white/10 overflow-hidden"
      >
        <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
          <Reveal className="max-w-[840px]">
            <h2 id="ai-heading" className="text-[19px] sm:text-[21px] font-semibold text-[#f5f5f7]">
              AI
            </h2>
            <p className="mt-3 text-[40px] sm:text-[60px] md:text-[72px] leading-[1.05] font-semibold tracking-[-0.025em] text-white">
              State‑of-the‑artificial intelligence.
            </p>
            <p className="mt-6 text-[18px] sm:text-[21px] leading-[1.45] font-medium text-[#86868b]">
              Apple silicon, and every major subsystem that powers it, is designed for AI — creating a platform that
              comprehensively unites hardware, software and ecosystem. So you can run demanding on-device AI workloads
              with incredible power efficiency. And as always, security and privacy are designed in, not just bolted on.
            </p>
          </Reveal>

          {/* LM Studio / TouchDesigner Hero */}
          <div className="mt-12 sm:mt-16">
            <div className="overflow-hidden rounded-[28px] bg-[#0b0b0c] border border-white/10">
              <AppleImage
                src={`${APPLE_IMG}/ai/ai_hero__cinv8xk2eoeq_large.jpg`}
                alt="16-inch silver MacBook Pro with PROLED XDR Display running TouchDesigner and LM Studio"
                className="w-full h-[280px] sm:h-[500px] md:h-[620px] object-cover"
              />
            </div>
            <div className="mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
              <p className="text-[13px] font-medium text-[#86868b] shrink-0">LM Studio, TouchDesigner</p>
              <p className="max-w-[740px] text-[16px] sm:text-[18px] leading-[1.52] text-[#a1a1a6]">
                Use AI to streamline workflows, create agents, manage inventory or analyse code. Locally run advanced AI
                apps like Comfy Desktop for image generation, Msty Studio and LM Studio for running LLMs and Topaz Video
                for video enhancement. And with AI built into the apps you already use, like Logic Pro and Adobe
                Photoshop, you can split audio into stems or make complex image modifications in seconds.
              </p>
            </div>
          </div>

          {/* Apple Intelligence & Siri AI Centerpiece */}
          <div className="mt-24 sm:mt-32 flex flex-col items-center text-center">
            <div className="w-[140px] h-[140px] sm:w-[190px] sm:h-[190px] rounded-full overflow-hidden mb-8">
              <AppleImage
                src={`${APPLE_IMG}/ai/ai_orb__dgkrvch7akwi_large.jpg`}
                alt="Apple Intelligence and Siri AI luminous orb"
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-[32px] sm:text-[48px] md:text-[56px] leading-[1.08] font-semibold tracking-[-0.025em] text-white max-w-[780px]">
              <span className="text-gradient-ai">Apple Intelligence and Siri AI.</span>
              <br />
              More personal. More powerful.
            </h3>
            <p className="mt-6 max-w-[700px] text-[17px] sm:text-[20px] leading-[1.48] text-[#a1a1a6]">
              The next generation of Apple Intelligence is centred around you, integrated into your apps and built with
              privacy. Apple Intelligence powers Siri AI — an entirely new version of Siri that’s more personal,
              conversational and powerful, along with helpful features across apps.<sup className="text-[12px]">7</sup>
            </p>
            <p className="mt-3 text-[13px] text-[#86868b]">
              Siri AI is available in English. Usage limits may apply.
            </p>
          </div>
        </div>

        {/* 4 Siri AI Feature Cards Horizontal Scroll */}
        <div className="mt-14 sm:mt-20">
          <div
            ref={siriScrollRef}
            className="flex gap-5 sm:gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory px-5 sm:px-8 lg:px-[max(2rem,calc((100vw-1260px)/2+2rem))] pb-4"
          >
            {SIRI_AI_CARDS.map((card) => (
              <article
                key={card.title}
                className="snap-start shrink-0 w-[84vw] sm:w-[460px] md:w-[540px] rounded-[28px] bg-[#161617] border border-white/10 overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/10] bg-black overflow-hidden">
                  <AppleImage src={card.image} alt={card.alt} className="w-full h-full object-cover" />
                </div>
                <div className="p-6 sm:p-8 flex-1">
                  <h4 className="text-[20px] font-semibold text-white">{card.title}</h4>
                  <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.5] text-[#a1a1a6]">{card.copy}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mx-auto max-w-[1260px] px-5 sm:px-8 mt-5 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => scrollSiri(-1)}
              aria-label="Previous Siri AI feature"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1d1d1f] text-[#f5f5f7] hover:bg-[#2c2c2e] border border-white/10 cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollSiri(1)}
              aria-label="Next Siri AI feature"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1d1d1f] text-[#f5f5f7] hover:bg-[#2c2c2e] border border-white/10 cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Great Powers Come With Great Privacy */}
        <div className="mx-auto max-w-[820px] px-5 sm:px-8 mt-20 sm:mt-28 text-center flex flex-col items-center">
          <AppleImage
            src={`${APPLE_IMG}/ai/ai_privacy__cix18lm9brma_large.png`}
            alt="Apple Privacy emblem"
            className="h-14 w-14 object-contain mb-6"
          />
          <h3 className="text-[28px] sm:text-[40px] leading-[1.1] font-semibold tracking-[-0.02em] text-white">
            Great powers come with great privacy.
          </h3>
          <p className="mt-5 text-[16px] sm:text-[18px] leading-[1.52] text-[#a1a1a6]">
            Apple Intelligence and Siri AI are designed to protect your privacy at every step. With powerful on-device
            processing, Apple Intelligence is aware of your personal information without collecting your personal
            information. And with groundbreaking Private Cloud Compute, Apple Intelligence can draw on larger
            server-based models, without making your data accessible to Apple or anyone else.
          </p>
        </div>
      </section>

      {/* SECTION 9: BATTERY */}
      <section
        id="battery"
        aria-labelledby="battery-heading"
        className="bg-[#050507] text-[#f5f5f7] py-20 sm:py-32 border-t border-white/10 overflow-hidden"
      >
        <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
          <Reveal className="max-w-[840px]">
            <h2 id="battery-heading" className="text-[19px] sm:text-[21px] font-semibold text-[#f5f5f7]">
              Battery
            </h2>
            <p className="mt-3 text-[40px] sm:text-[60px] md:text-[72px] leading-[1.05] font-semibold tracking-[-0.025em] text-white">
              Up to 24 hours of battery life. Go from dawn to done.
            </p>
            <p className="mt-6 text-[18px] sm:text-[21px] leading-[1.45] font-medium text-[#86868b]">
              MacBook Pro with PROLED XDR Display delivers up to 24 hours of battery life,
              <sup className="text-[12px]">1</sup> and both models provide the same great performance whether they’re
              plugged in or on battery. Which means you get to spend more time thinking about outlets for your passion,
              not your laptop.
            </p>
          </Reveal>

          {/* Cinematic Night Van DaVinci Resolve Battery Hero */}
          <div className="mt-12 sm:mt-16 overflow-hidden rounded-[28px] bg-black border border-white/10">
            <AppleImage
              src={`${APPLE_IMG}/battery/battery_hero__c8gxlalyqeie_large.jpg`}
              alt="Person editing video in DaVinci Resolve Studio on MacBook Pro with PROLED XDR Display inside a van overlooking a city skyline at night"
              className="w-full h-[280px] sm:h-[520px] md:h-[640px] object-cover"
            />
          </div>

          {/* Two Bold Battery Callouts */}
          <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-12 border-t border-white/15 pt-10 max-w-[780px]">
            <figure>
              <span className="text-[15px] text-[#86868b]">Up to</span>
              <p className="text-[36px] sm:text-[48px] font-semibold tracking-[-0.025em] text-white tabular-nums mt-1">
                13 more hours
              </p>
              <figcaption className="text-[15px] text-[#a1a1a6] mt-1">
                than Intel-based MacBook Pro<sup className="text-[11px]">1</sup>
              </figcaption>
            </figure>
            <figure>
              <span className="text-[15px] text-[#86868b]">Fast charge up to</span>
              <p className="text-[36px] sm:text-[48px] font-semibold tracking-[-0.025em] text-white tabular-nums mt-1">
                50% battery
              </p>
              <figcaption className="text-[15px] text-[#a1a1a6] mt-1">
                in 30 minutes<sup className="text-[11px]">34</sup>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
    </>
  );
};
