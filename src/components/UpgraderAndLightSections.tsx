import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, HelpCircle, Plus, X } from 'lucide-react';
import {
  APPLE_IMG,
  ENVIRONMENT_CARDS,
  INCENTIVE_CARDS,
  IncentiveCard,
  MAC_INDEX_COLUMNS,
  UPGRADER_OPTIONS,
  VALUES_CARDS,
} from '../data/macbookData';
import { AppleImage } from './AppleMedia';

interface UpgraderAndLightSectionsProps {
  onOpenBuyModal: () => void;
  onOpenCompareModal: () => void;
}

export const UpgraderAndLightSections: React.FC<UpgraderAndLightSectionsProps> = ({
  onOpenBuyModal,
  onOpenCompareModal,
}) => {
  const [upgradeFrom, setUpgradeFrom] = useState<'m1' | 'intel'>('m1');
  const [showUpgradeHelp, setShowUpgradeHelp] = useState(false);
  const [activeIncentive, setActiveIncentive] = useState<IncentiveCard | null>(null);
  const incentiveScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!activeIncentive) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIncentive(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIncentive]);

  const currentUpgrader = UPGRADER_OPTIONS[upgradeFrom];

  const scrollIncentives = (dir: number) => {
    const el = incentiveScrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.min(420, el.clientWidth * 0.8), behavior: 'smooth' });
  };

  return (
    <>
      {/* SECTION 14: UPGRADER (FINAL DARK SECTION) */}
      <section
        id="upgrade"
        aria-labelledby="upgrader-heading"
        className="bg-black text-[#f5f5f7] py-20 sm:py-32 border-t border-white/10 overflow-hidden"
      >
        <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
            <h2
              id="upgrader-heading"
              className="text-[34px] sm:text-[50px] md:text-[56px] leading-[1.07] font-semibold tracking-[-0.025em] text-white max-w-[600px]"
            >
              There’s never been a better time to upgrade.
            </h2>

            <div className="flex flex-col items-start lg:items-end gap-2">
              <label htmlFor="upgrade-model-select" className="text-[14px] font-medium text-[#a1a1a6]">
                Select your current MacBook Pro:
              </label>
              <div className="flex items-center gap-2 relative">
                <select
                  id="upgrade-model-select"
                  value={upgradeFrom}
                  onChange={(e) => setUpgradeFrom(e.target.value as 'm1' | 'intel')}
                  className="rounded-xl bg-[#1d1d1f] border border-white/20 px-4 py-3 pr-9 text-[15px] font-medium text-white outline-none focus:border-[#2997ff] cursor-pointer"
                >
                  <option value="m1">14″ or 16″ with M1 Pro or M1 Max</option>
                  <option value="intel">15″ or 16″ Intel-based</option>
                </select>
                <button
                  type="button"
                  onClick={() => setShowUpgradeHelp((prev) => !prev)}
                  aria-label="Additional Help"
                  aria-expanded={showUpgradeHelp}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1d1d1f] border border-white/15 text-[#a1a1a6] hover:text-white cursor-pointer"
                >
                  <HelpCircle className="h-4 w-4" />
                </button>
                {showUpgradeHelp && (
                  <div className="absolute right-0 top-14 z-30 w-[280px] rounded-2xl bg-[#262629] border border-white/15 p-4 text-[13px] leading-[1.45] text-[#f5f5f7] shadow-2xl">
                    <p className="font-semibold text-white mb-1">Don’t know which model you have?</p>
                    <p className="text-[#c7c7cc]">
                      Click the Apple logo in the upper left of your screen and choose About This Mac.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <p className="text-[19px] sm:text-[22px] text-[#a1a1a6] mb-8">
            Here’s what you get with the new <strong className="font-semibold text-white">MacBook Pro with PROLED XDR Display.</strong>
          </p>

          {/* 6-Card Bento Grid */}
          <ul
            key={upgradeFrom}
            aria-label={currentUpgrader.label}
            className="animate-apple-fade grid grid-cols-1 md:grid-cols-3 gap-5"
          >
            {currentUpgrader.cards.map((card) => (
              <li
                key={card.id}
                className={`rounded-[26px] bg-[#161617] border border-white/10 overflow-hidden flex flex-col justify-between ${
                  card.colSpan ?? ''
                }`}
              >
                {card.type === 'photo' ? (
                  <div className="relative h-full min-h-[260px] flex flex-col justify-between">
                    <div className="p-6 sm:p-7 relative z-10">
                      <p className="text-[20px] sm:text-[22px] leading-[1.25] font-semibold text-white max-w-[360px]">
                        {card.text}
                      </p>
                    </div>
                    {card.image && (
                      <div className="w-full h-[180px] sm:h-[220px] mt-auto overflow-hidden">
                        <AppleImage src={card.image} alt={card.text || ''} className="w-full h-full object-cover" />
                      </div>
                    )}
                  </div>
                ) : card.type === 'icon' ? (
                  <div className="p-6 sm:p-8 flex flex-col justify-between h-full min-h-[240px]">
                    {card.image && (
                      <AppleImage src={card.image} alt="" className="h-12 w-12 object-contain mb-6" />
                    )}
                    <p className="text-[20px] sm:text-[22px] leading-[1.28] font-semibold text-[#f5f5f7]">
                      {card.text}
                      {'emphasis' in card && card.emphasis && (
                        <strong className="text-[#2997ff]">{card.emphasis}</strong>
                      )}
                      {card.statPost}
                    </p>
                  </div>
                ) : (
                  <div className="p-6 sm:p-8 flex flex-col justify-center h-full min-h-[240px]">
                    <span className="text-[15px] text-[#86868b]">{card.statPre}</span>
                    <span className="text-[38px] sm:text-[46px] font-semibold tracking-[-0.025em] text-gradient-m5 tabular-nums my-1">
                      {card.statBig}
                    </span>
                    <span className="text-[17px] text-[#c7c7cc]">{card.statPost}</span>
                  </div>
                )}
              </li>
            ))}
          </ul>

          {/* Apple Trade In Banner */}
          <div className="mt-10 rounded-[26px] bg-[#161617] border border-white/10 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <AppleImage
                src={`${APPLE_IMG}/upgraders/logo_trade_in__376aat0ecz6q_large.png`}
                alt="Apple Trade In"
                className="h-7 w-auto object-contain self-start"
              />
              <p className="text-[15px] sm:text-[16px] text-[#c7c7cc] max-w-[600px]">
                Get credit towards a new MacBook Pro with PROLED XDR Display when you trade in an eligible device at an
                Apple Store.<sup className="text-[11px]">36</sup>
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenBuyModal}
              className="inline-flex items-center text-[15px] font-medium text-[#2997ff] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Find a store
              <ChevronRight className="h-4 w-4 ml-0.5" />
            </button>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* TRANSITION TO APPLE LIGHT THEME (#f5f5f7) FOR SHOPPING & ECOSYSTEM  */}
      {/* =================================================================== */}

      {/* SECTION 15: WHY APPLE IS THE BEST PLACE TO SHOP MAC */}
      <section
        id="why-apple"
        aria-labelledby="why-apple-heading"
        className="bg-[#f5f5f7] text-[#1d1d1f] pt-20 sm:pt-28 pb-16 sm:pb-24 overflow-hidden"
      >
        <div className="mx-auto max-w-[1260px] px-5 sm:px-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-14">
          <h2
            id="why-apple-heading"
            className="text-[32px] sm:text-[48px] md:text-[56px] leading-[1.07] font-semibold tracking-[-0.025em] text-[#1d1d1f] max-w-[680px]"
          >
            Why Apple is the best place to shop Mac.
          </h2>
          <button
            type="button"
            onClick={onOpenBuyModal}
            className="inline-flex items-center text-[17px] font-normal text-[#0066cc] hover:underline self-start sm:self-auto whitespace-nowrap cursor-pointer"
          >
            Shop Mac
            <ChevronRight className="h-4 w-4 ml-0.5" />
          </button>
        </div>

        {/* 8-Card Horizontal Incentive Carousel */}
        <div
          ref={incentiveScrollRef}
          className="flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory px-5 sm:px-8 lg:px-[max(2rem,calc((100vw-1260px)/2+2rem))] pb-4"
        >
          {INCENTIVE_CARDS.map((card) => (
            <article
              key={card.id}
              className="snap-start shrink-0 w-[82vw] sm:w-[372px] rounded-[28px] bg-white border border-black/[0.06] overflow-hidden flex flex-col justify-between transition-transform duration-300 hover:scale-[1.01]"
            >
              <div className="p-7 pb-4">
                <h3 className="text-[14px] font-semibold text-[#6e6e73]">{card.eyebrow}</h3>
                <p className="mt-2 text-[24px] leading-[1.18] font-semibold tracking-[-0.02em] text-[#1d1d1f]">
                  {card.headline}
                </p>
                <p className="mt-2.5 text-[15px] leading-[1.45] text-[#6e6e73]">{card.subcopy}</p>
              </div>

              <div className="relative mt-auto">
                <div className="h-[220px] w-full overflow-hidden bg-[#f5f5f7]">
                  <AppleImage src={card.image} alt={card.eyebrow} className="w-full h-full object-cover" />
                </div>
                <button
                  type="button"
                  onClick={() => setActiveIncentive(card)}
                  aria-label={`More about ${card.eyebrow}`}
                  className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#1d1d1f] text-white hover:bg-[#333336] transition-colors cursor-pointer shadow-md"
                >
                  <Plus className="h-4 w-4" strokeWidth={2.4} />
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mx-auto max-w-[1260px] px-5 sm:px-8 mt-5 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => scrollIncentives(-1)}
            aria-label="Previous shopping benefit"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e8e8ed] text-[#1d1d1f] hover:bg-[#dcdce2] cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollIncentives(1)}
            aria-label="Next shopping benefit"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e8e8ed] text-[#1d1d1f] hover:bg-[#dcdce2] cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </section>

      {/* SECTION 16: KEEP EXPLORING MAC (SIDE-BY-SIDE CONTRAST) */}
      <section
        id="compare"
        aria-labelledby="contrast-heading"
        className="bg-[#f5f5f7] text-[#1d1d1f] py-16 sm:py-24 overflow-hidden"
      >
        <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <h2
              id="contrast-heading"
              className="text-[32px] sm:text-[48px] md:text-[56px] leading-[1.07] font-semibold tracking-[-0.025em] text-[#1d1d1f]"
            >
              Keep exploring Mac.
            </h2>
            <button
              type="button"
              onClick={onOpenCompareModal}
              className="inline-flex items-center text-[17px] font-normal text-[#0066cc] hover:underline self-start sm:self-auto whitespace-nowrap cursor-pointer"
            >
              Explore all Mac models
              <ChevronRight className="h-4 w-4 ml-0.5" />
            </button>
          </div>

          <div className="rounded-[28px] bg-white border border-black/[0.06] p-6 sm:p-10 md:p-14 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-10">
            {/* Column 1: MacBook Pro with PROLED XDR Display */}
            <div className="flex flex-col items-center text-center">
              <div className="h-[190px] sm:h-[220px] flex items-center justify-center mb-6">
                <AppleImage
                  src={`${APPLE_IMG}/contrast/product-tile_macbook_proled_xdr__d81stf7ksgwi_large.png`}
                  alt="MacBook Pro with PROLED XDR Display 14-inch and 16-inch"
                  className="max-h-full w-auto object-contain"
                />
              </div>
              <div className="flex items-center gap-2 mb-4" aria-label="Available colours: Space Black, Silver">
                <span className="h-3 w-3 rounded-full bg-[#2e2c2f] border border-black/15" title="Space Black" />
                <span className="h-3 w-3 rounded-full bg-[#e3e4e6] border border-black/15" title="Silver" />
              </div>
              <span className="text-[12px] font-semibold text-[#bf4800]">New</span>
              <h3 className="mt-1 text-[24px] sm:text-[28px] font-semibold tracking-[-0.02em] text-[#1d1d1f]">
                MacBook Pro 14″ and 16″
              </h3>
              <p className="text-[14px] font-semibold text-[#1d1d1f] mt-0.5">PROLED XDR Display</p>
              <p className="mt-3 text-[15px] text-[#6e6e73] max-w-[300px]">
                The most advanced MacBook Pro with the world’s best laptop display.
              </p>
              <p className="mt-4 text-[15px] font-semibold text-[#1d1d1f] tabular-nums">
                From ₹349900.00*
                <span className="block font-normal text-[#6e6e73] text-[13px] mt-0.5">
                  or ₹55817.00/mo. for 6 mo.‡
                </span>
              </p>
              <div className="mt-6 flex items-center gap-5">
                <span className="text-[14px] font-medium text-[#6e6e73]">Currently viewing</span>
                <button
                  type="button"
                  onClick={onOpenBuyModal}
                  className="rounded-full bg-[#0071e3] px-5 py-2 text-[14px] font-normal text-white hover:bg-[#0077ed] transition-colors cursor-pointer"
                >
                  Buy
                </button>
              </div>

              {/* Spec Rows */}
              <div className="w-full border-t border-black/10 mt-10 pt-8 space-y-7">
                <div className="flex flex-col items-center">
                  <AppleImage
                    src={`${APPLE_IMG}/contrast/icon_tandem_oled__fsw6rqju21ei_large.png`}
                    alt=""
                    className="h-9 w-9 object-contain mb-2"
                  />
                  <p className="text-[15px] font-semibold text-[#1d1d1f]">PROLED XDR display</p>
                  <p className="text-[13px] text-[#6e6e73]">Tandem OLED</p>
                </div>
                <div className="flex flex-col items-center">
                  <AppleImage
                    src={`${APPLE_IMG}/contrast/icon_touch__ghu9wcpwrpqq_large.png`}
                    alt=""
                    className="h-9 w-9 object-contain mb-2"
                  />
                  <p className="text-[15px] font-semibold text-[#1d1d1f]">Touch display</p>
                </div>
                <div className="flex flex-col items-center">
                  <AppleImage
                    src={`${APPLE_IMG}/contrast/icon_m5_pro_m5_max__bdn0252is242_large.png`}
                    alt=""
                    className="h-9 w-auto object-contain mb-2"
                  />
                  <p className="text-[14px] text-[#1d1d1f]">Apple M5 Pro or M5 Max chip</p>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-[12px] text-[#6e6e73]">Up to</span>
                  <p className="text-[24px] font-semibold text-[#1d1d1f] tabular-nums">24 hours</p>
                  <p className="text-[13px] text-[#6e6e73]">battery life¹</p>
                </div>
                <div className="flex flex-col items-center">
                  <AppleImage
                    src={`${APPLE_IMG}/contrast/icon_apple_intelligence__f2kv7nqoc26i_large.png`}
                    alt=""
                    className="h-9 w-9 object-contain mb-2"
                  />
                  <p className="text-[14px] text-[#1d1d1f]">Apple Intelligence and Siri AI⁷</p>
                </div>
              </div>
            </div>

            {/* Column 2: MacBook Pro 14" & 16" Liquid Retina XDR */}
            <div className="flex flex-col items-center text-center md:border-l md:border-black/10 md:pl-10">
              <div className="h-[190px] sm:h-[220px] flex items-center justify-center mb-6">
                <AppleImage
                  src={`${APPLE_IMG}/contrast/product-tile_macbook_pro__d6ml8tonzc4m_large.png`}
                  alt="MacBook Pro 14-inch and 16-inch Liquid Retina XDR"
                  className="max-h-full w-auto object-contain"
                />
              </div>
              <div className="flex items-center gap-2 mb-4" aria-label="Available colours: Space Black, Silver">
                <span className="h-3 w-3 rounded-full bg-[#2e2c2f] border border-black/15" title="Space Black" />
                <span className="h-3 w-3 rounded-full bg-[#e3e4e6] border border-black/15" title="Silver" />
              </div>
              <span className="text-[12px] font-semibold text-[#bf4800]">New 14″ with M6</span>
              <h3 className="mt-1 text-[24px] sm:text-[28px] font-semibold tracking-[-0.02em] text-[#1d1d1f]">
                MacBook Pro 14″ and 16″
              </h3>
              <p className="text-[14px] font-semibold text-transparent mt-0.5 select-none" aria-hidden="true">
                Standard
              </p>
              <p className="mt-3 text-[15px] text-[#6e6e73] max-w-[300px]">
                A powerful laptop for every kind of pro.
              </p>
              <p className="mt-4 text-[15px] font-semibold text-[#1d1d1f] tabular-nums">
                From ₹239900.00*
                <span className="block font-normal text-[#6e6e73] text-[13px] mt-0.5">
                  or ₹37483.00/mo. for 6 mo.‡
                </span>
              </p>
              <div className="mt-6 flex items-center gap-5">
                <button
                  type="button"
                  onClick={onOpenCompareModal}
                  className="rounded-full bg-[#0071e3] px-5 py-2 text-[14px] font-normal text-white hover:bg-[#0077ed] transition-colors cursor-pointer"
                >
                  Learn more
                </button>
                <button
                  type="button"
                  onClick={onOpenBuyModal}
                  className="inline-flex items-center text-[15px] font-normal text-[#0066cc] hover:underline cursor-pointer"
                >
                  Buy
                  <ChevronRight className="h-4 w-4 ml-0.5" />
                </button>
              </div>

              {/* Spec Rows */}
              <div className="w-full border-t border-black/10 mt-10 pt-8 space-y-7">
                <div className="flex flex-col items-center">
                  <AppleImage
                    src={`${APPLE_IMG}/contrast/icon_mini_led__bnbaybhgqjxy_large.png`}
                    alt=""
                    className="h-9 w-9 object-contain mb-2"
                  />
                  <p className="text-[15px] font-semibold text-[#1d1d1f]">Liquid Retina XDR display</p>
                  <p className="text-[13px] text-[#6e6e73]">Mini-LED</p>
                </div>
                <div className="flex flex-col items-center justify-center min-h-[62px]">
                  <p className="text-[22px] text-[#6e6e73]" aria-label="Touch display not applicable">
                    —
                  </p>
                </div>
                <div className="flex flex-col items-center">
                  <AppleImage
                    src={`${APPLE_IMG}/contrast/icon_m6_m5_pro_m5_max__flmqdj76436m_large.png`}
                    alt=""
                    className="h-9 w-auto object-contain mb-2"
                  />
                  <p className="text-[14px] text-[#1d1d1f]">Apple M6, M5 Pro or M5 Max chip</p>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-[12px] text-[#6e6e73]">Up to</span>
                  <p className="text-[24px] font-semibold text-[#1d1d1f] tabular-nums">24 hours</p>
                  <p className="text-[13px] text-[#6e6e73]">battery life⁵</p>
                </div>
                <div className="flex flex-col items-center">
                  <AppleImage
                    src={`${APPLE_IMG}/contrast/icon_apple_intelligence__f2kv7nqoc26i_large.png`}
                    alt=""
                    className="h-9 w-9 object-contain mb-2"
                  />
                  <p className="text-[14px] text-[#1d1d1f]">Apple Intelligence and Siri AI⁷</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 17: ENVIRONMENT */}
      <section
        aria-labelledby="environment-heading"
        className="bg-[#f5f5f7] text-[#1d1d1f] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-14">
            <h2
              id="environment-heading"
              className="text-[30px] sm:text-[44px] md:text-[52px] leading-[1.08] font-semibold tracking-[-0.025em] text-[#1d1d1f] max-w-[740px]"
            >
              MacBook Pro with PROLED XDR Display and the environment.
            </h2>
            <a
              href="https://www.apple.com/in/environment/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[16px] text-[#0066cc] hover:underline self-start sm:self-auto whitespace-nowrap"
            >
              <span>Product Environmental Report (PDF)</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ENVIRONMENT_CARDS.map((card) => (
              <div
                key={card.headline}
                className="rounded-[26px] bg-white border border-black/[0.06] p-8 flex flex-col justify-between min-h-[210px]"
              >
                <AppleImage src={card.icon} alt="" className="h-11 w-11 object-contain mb-6" />
                <h3 className="text-[22px] sm:text-[24px] leading-[1.2] font-semibold tracking-[-0.015em] text-[#1d1d1f]">
                  {card.headline}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 18: OUR VALUES LEAD THE WAY */}
      <section
        aria-labelledby="values-heading"
        className="bg-[#f5f5f7] text-[#1d1d1f] py-16 sm:py-24 border-b border-black/10"
      >
        <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
          <h2
            id="values-heading"
            className="text-[32px] sm:text-[48px] md:text-[56px] leading-[1.07] font-semibold tracking-[-0.025em] text-[#1d1d1f] mb-10 sm:mb-14"
          >
            Our values lead the way.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VALUES_CARDS.map((card) => (
              <div
                key={card.headline}
                className="rounded-[26px] bg-white border border-black/[0.06] p-8 flex flex-col justify-between"
              >
                <div>
                  <AppleImage src={card.icon} alt="" className="h-11 w-11 object-contain mb-6" />
                  <h3 className="text-[22px] sm:text-[24px] leading-[1.2] font-semibold tracking-[-0.015em] text-[#1d1d1f]">
                    {card.headline}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.5] text-[#6e6e73]">{card.body}</p>
                </div>
                <a
                  href="#footnotes"
                  className="mt-6 inline-flex items-center text-[15px] font-normal text-[#0066cc] hover:underline"
                >
                  {card.linkLabel}
                  <ChevronRight className="h-4 w-4 ml-0.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 19: MAC INDEX */}
      <section id="mac-index" aria-labelledby="mac-index-heading" className="bg-white text-[#1d1d1f] py-20 sm:py-28">
        <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-12">
            <h2
              id="mac-index-heading"
              className="text-[40px] sm:text-[56px] leading-[1.05] font-semibold tracking-[-0.025em] text-[#1d1d1f]"
            >
              Mac
            </h2>
            <p className="text-[20px] sm:text-[24px] font-semibold tracking-[-0.015em] text-[#6e6e73]">
              Think different.
            </p>
          </div>

          <nav aria-label="Mac directory" className="grid grid-cols-1 sm:grid-cols-3 gap-10">
            {MAC_INDEX_COLUMNS.map((col, colIdx) => (
              <div key={col.heading}>
                <p className="text-[12px] font-semibold text-[#6e6e73] mb-4">{col.heading}</p>
                <ul className="space-y-2">
                  {col.primary.map((link) => (
                    <li key={link}>
                      <a
                        href="#top"
                        onClick={(e) => {
                          if (link === 'Shop Mac') {
                            e.preventDefault();
                            onOpenBuyModal();
                          }
                        }}
                        className={`${
                          colIdx === 0
                            ? 'text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em]'
                            : 'text-[15px] font-semibold'
                        } text-[#1d1d1f] hover:text-[#0066cc] transition-colors block`}
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
                {col.secondary.length > 0 && (
                  <ul className="mt-6 space-y-2">
                    {col.secondary.map((link) => (
                      <li key={link}>
                        <a
                          href="#compare"
                          onClick={(e) => {
                            if (link === 'Compare Mac') {
                              e.preventDefault();
                              onOpenCompareModal();
                            }
                          }}
                          className="text-[14px] font-semibold text-[#1d1d1f] hover:text-[#0066cc] transition-colors block"
                        >
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </nav>
        </div>
      </section>

      {/* INCENTIVE DETAIL MODAL */}
      {activeIncentive && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeIncentive.eyebrow}
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveIncentive(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-md p-4"
        >
          <div className="relative w-full max-w-[620px] rounded-[28px] bg-white text-[#1d1d1f] p-7 sm:p-10 shadow-2xl max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setActiveIncentive(null)}
              aria-label={`Close ${activeIncentive.eyebrow} dialog`}
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full bg-[#e8e8ed] text-[#1d1d1f] hover:bg-[#dcdce2] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <p className="text-[14px] font-semibold text-[#6e6e73]">{activeIncentive.eyebrow}</p>
            <h3 className="mt-2 text-[28px] sm:text-[34px] leading-[1.12] font-semibold tracking-[-0.02em] text-[#1d1d1f] pr-8">
              {activeIncentive.modalTitle}
            </h3>
            <p className="mt-4 text-[16px] leading-[1.55] text-[#424245]">{activeIncentive.modalBody}</p>
            {activeIncentive.modalNote && (
              <p className="mt-3 text-[12px] text-[#6e6e73]">{activeIncentive.modalNote}</p>
            )}
            {activeIncentive.qrCode && (
              <div className="mt-6 flex items-center gap-4 rounded-2xl bg-[#f5f5f7] p-4">
                <AppleImage
                  src={activeIncentive.qrCode}
                  alt="Scan QR code to download Apple Store app"
                  className="h-24 w-24 object-contain rounded-lg bg-white p-1"
                />
                <p className="text-[14px] font-medium text-[#1d1d1f]">
                  Download the Apple Store app. Scan the QR code to get started.
                </p>
              </div>
            )}
            <div className="mt-7 flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  const shouldBuy = activeIncentive.id !== 'apple-store-app';
                  setActiveIncentive(null);
                  if (shouldBuy) onOpenBuyModal();
                }}
                className="rounded-full bg-[#0071e3] px-6 py-2.5 text-[15px] font-medium text-white hover:bg-[#0077ed] transition-colors cursor-pointer"
              >
                {activeIncentive.modalCta}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
