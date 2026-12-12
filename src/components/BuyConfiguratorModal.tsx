import React, { useEffect, useRef, useState } from 'react';
import { Check, X } from 'lucide-react';
import { APPLE_IMG, APPLE_MEDIA_A } from '../data/macbookData';
import {
  calculateIndiaPrice,
  ChipOption,
  DisplayGlassOption,
  FinishOption,
  formatAppleInr,
  getAvailableMemoryOptions,
  getAvailableStorageOptions,
  getDefaultMemoryForChip,
  getDefaultStorageForChip,
  MacConfiguration,
  ScreenSize,
} from '../utils/macbookLogic';
import { AppleImage, AppleVideo } from './AppleMedia';

function useEscapeClose(open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);
}

interface BuyConfiguratorModalProps {
  open: boolean;
  onClose: () => void;
  onAddToBag: (config: MacConfiguration, mrpInr: number, monthlyEmi6MoInr: number) => void;
}

export const BuyConfiguratorModal: React.FC<BuyConfiguratorModalProps> = ({
  open,
  onClose,
  onAddToBag,
}) => {
  const [size, setSize] = useState<ScreenSize>('14');
  const [finish, setFinish] = useState<FinishOption>('space-black');
  const [chip, setChip] = useState<ChipOption>('m5-pro');
  const [glass, setGlass] = useState<DisplayGlassOption>('standard');
  const [memoryGb, setMemoryGb] = useState<number>(24);
  const [storageTb, setStorageTb] = useState<number>(1);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const closeTimerRef = useRef<number | null>(null);

  useEscapeClose(open, onClose);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  if (!open) return null;

  const handleChipChange = (nextChip: ChipOption) => {
    setChip(nextChip);
    setMemoryGb(getDefaultMemoryForChip(nextChip));
    setStorageTb(getDefaultStorageForChip(nextChip));
  };

  const config: MacConfiguration = { size, finish, chip, glass, memoryGb, storageTb };
  const breakdown = calculateIndiaPrice(config);

  const previewImg =
    finish === 'space-black'
      ? `${APPLE_IMG}/product-viewer/pv_colors_spaceblack__f7rjyt5tgqmy_large.jpg`
      : `${APPLE_IMG}/product-viewer/pv_colors_silver__e9u5y7p26te2_large.jpg`;

  const handleAdd = () => {
    if (addedFeedback) return;
    onAddToBag(config, breakdown.mrpInr, breakdown.monthlyEmi6MoInr);
    setAddedFeedback(true);
    closeTimerRef.current = window.setTimeout(() => {
      setAddedFeedback(false);
      onClose();
    }, 850);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Configure MacBook Pro with PROLED XDR Display"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-3 sm:p-6 overflow-y-auto"
    >
      <div className="relative w-full max-w-[960px] max-h-[92vh] overflow-y-auto rounded-[28px] bg-[#161617] border border-white/15 text-[#f5f5f7] shadow-2xl">
        <div className="sticky top-0 z-20 flex items-center justify-between apple-glass-dark border-b border-white/10 px-6 sm:px-8 py-4">
          <div>
            <p className="text-[12px] font-semibold text-[#bf4800]">New</p>
            <h2 className="text-[19px] sm:text-[22px] font-semibold tracking-tight text-white">
              Buy MacBook Pro with PROLED XDR Display
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close configurator"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#2c2c2e] text-white hover:bg-[#3a3a3c] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-8">
          {/* Left Sticky Preview & Live India Pricing */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="overflow-hidden rounded-2xl bg-black border border-white/10">
              <AppleImage
                src={previewImg}
                alt={`MacBook Pro with PROLED XDR Display in ${finish === 'space-black' ? 'Space Black' : 'Silver'}`}
                className="w-full h-[220px] sm:h-[260px] object-cover"
              />
            </div>

            <div className="rounded-2xl bg-[#1d1d1f] border border-white/10 p-5 space-y-2 tabular-nums">
              <p className="text-[13px] text-[#86868b]">MRP (Incl. of all taxes)</p>
              <p className="text-[28px] font-semibold text-white">{formatAppleInr(breakdown.mrpInr)}*</p>
              <p className="text-[14px] text-[#a1a1a6]">
                or {formatAppleInr(breakdown.monthlyEmi6MoInr)}/mo. for 6 mo.‡
              </p>
              <p className="text-[12px] text-[#2997ff] pt-1">
                Includes ₹15000.00 instant cashback with eligible cards.
              </p>
            </div>
          </div>

          {/* Right Configuration Options */}
          <div className="lg:col-span-7 space-y-6">
            {/* Screen Size */}
            <div>
              <p className="text-[13px] font-semibold text-[#a1a1a6] mb-2.5">Display Size</p>
              <div className="grid grid-cols-2 gap-3">
                {(['14', '16'] as ScreenSize[]).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`rounded-xl border p-4 text-left transition-all cursor-pointer ${
                      size === s
                        ? 'border-[#2997ff] bg-[#0071e3]/15 text-white'
                        : 'border-white/15 bg-[#1d1d1f] text-[#c7c7cc] hover:border-white/30'
                    }`}
                  >
                    <p className="text-[16px] font-semibold">{s}″ PROLED XDR</p>
                    <p className="text-[12px] text-[#86868b] mt-0.5">
                      {s === '14' ? '36.1 cm (14.2″) · 1.38 kg' : '41.4 cm (16.3″) · 1.82 kg'}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Finish */}
            <div>
              <p className="text-[13px] font-semibold text-[#a1a1a6] mb-2.5">
                Finish — <span className="text-white">{finish === 'space-black' ? 'Space Black' : 'Silver'}</span>
              </p>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setFinish('space-black')}
                  className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-[14px] font-medium cursor-pointer ${
                    finish === 'space-black'
                      ? 'border-[#2997ff] bg-[#0071e3]/15 text-white'
                      : 'border-white/15 bg-[#1d1d1f] text-[#c7c7cc]'
                  }`}
                >
                  <span className="h-5 w-5 rounded-full bg-[#2e2c2f] border border-white/30" />
                  Space Black
                </button>
                <button
                  type="button"
                  onClick={() => setFinish('silver')}
                  className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-[14px] font-medium cursor-pointer ${
                    finish === 'silver'
                      ? 'border-[#2997ff] bg-[#0071e3]/15 text-white'
                      : 'border-white/15 bg-[#1d1d1f] text-[#c7c7cc]'
                  }`}
                >
                  <span className="h-5 w-5 rounded-full bg-[#e3e4e6] border border-black/20" />
                  Silver
                </button>
              </div>
            </div>

            {/* Chip */}
            <div>
              <p className="text-[13px] font-semibold text-[#a1a1a6] mb-2.5">Apple Silicon</p>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleChipChange('m5-pro')}
                  className={`rounded-xl border p-4 text-left cursor-pointer ${
                    chip === 'm5-pro'
                      ? 'border-[#2997ff] bg-[#0071e3]/15 text-white'
                      : 'border-white/15 bg-[#1d1d1f] text-[#c7c7cc]'
                  }`}
                >
                  <p className="text-[16px] font-semibold">Apple M5 Pro</p>
                  <p className="text-[12px] text-[#86868b] mt-0.5">Up to 18-core CPU · 20-core GPU</p>
                </button>
                <button
                  type="button"
                  onClick={() => handleChipChange('m5-max')}
                  className={`rounded-xl border p-4 text-left cursor-pointer ${
                    chip === 'm5-max'
                      ? 'border-[#2997ff] bg-[#0071e3]/15 text-white'
                      : 'border-white/15 bg-[#1d1d1f] text-[#c7c7cc]'
                  }`}
                >
                  <p className="text-[16px] font-semibold">Apple M5 Max</p>
                  <p className="text-[12px] text-[#86868b] mt-0.5">18-core CPU · Up to 40-core GPU</p>
                </button>
              </div>
            </div>

            {/* Display Glass */}
            <div>
              <p className="text-[13px] font-semibold text-[#a1a1a6] mb-2.5">Display Glass</p>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setGlass('standard')}
                  className={`rounded-xl border p-3.5 text-left cursor-pointer ${
                    glass === 'standard'
                      ? 'border-[#2997ff] bg-[#0071e3]/15 text-white'
                      : 'border-white/15 bg-[#1d1d1f] text-[#c7c7cc]'
                  }`}
                >
                  <p className="text-[14px] font-semibold">Standard display</p>
                  <p className="text-[12px] text-[#86868b]">Included</p>
                </button>
                <button
                  type="button"
                  onClick={() => setGlass('nano-texture')}
                  className={`rounded-xl border p-3.5 text-left cursor-pointer ${
                    glass === 'nano-texture'
                      ? 'border-[#2997ff] bg-[#0071e3]/15 text-white'
                      : 'border-white/15 bg-[#1d1d1f] text-[#c7c7cc]'
                  }`}
                >
                  <p className="text-[14px] font-semibold">Nano-texture display</p>
                  <p className="text-[12px] text-[#86868b] tabular-nums">+ ₹15000.00</p>
                </button>
              </div>
            </div>

            {/* Memory & Storage */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-[13px] font-semibold text-[#a1a1a6] mb-2">Unified Memory</p>
                <div className="flex flex-wrap gap-2">
                  {getAvailableMemoryOptions(chip).map((mem) => (
                    <button
                      key={mem}
                      type="button"
                      onClick={() => setMemoryGb(mem)}
                      className={`rounded-lg border px-3.5 py-2 text-[13px] font-semibold tabular-nums cursor-pointer ${
                        memoryGb === mem
                          ? 'border-[#2997ff] bg-[#0071e3]/20 text-white'
                          : 'border-white/15 bg-[#1d1d1f] text-[#c7c7cc]'
                      }`}
                    >
                      {mem}GB
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[13px] font-semibold text-[#a1a1a6] mb-2">SSD Storage</p>
                <div className="flex flex-wrap gap-2">
                  {getAvailableStorageOptions(chip).map((tb) => (
                    <button
                      key={tb}
                      type="button"
                      onClick={() => setStorageTb(tb)}
                      className={`rounded-lg border px-3.5 py-2 text-[13px] font-semibold tabular-nums cursor-pointer ${
                        storageTb === tb
                          ? 'border-[#2997ff] bg-[#0071e3]/20 text-white'
                          : 'border-white/15 bg-[#1d1d1f] text-[#c7c7cc]'
                      }`}
                    >
                      {tb}TB
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="button"
              disabled={addedFeedback}
              onClick={handleAdd}
              className="w-full rounded-full bg-[#0071e3] hover:bg-[#0077ed] disabled:opacity-80 py-3.5 text-[16px] font-medium text-white transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              {addedFeedback ? (
                <>
                  <Check className="h-5 w-5" />
                  <span>Added to Bag</span>
                </>
              ) : (
                <span>Add to Bag — {formatAppleInr(breakdown.mrpInr)}</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* COMPARE MACBOOK PRO MODELS MODAL */
export const CompareModelsModal: React.FC<{ open: boolean; onClose: () => void; onBuy: () => void }> = ({
  open,
  onClose,
  onBuy,
}) => {
  useEscapeClose(open, onClose);
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Compare MacBook Pro models"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-6 overflow-y-auto"
    >
      <div className="relative w-full max-w-[880px] max-h-[90vh] overflow-y-auto rounded-[28px] bg-[#161617] border border-white/15 p-6 sm:p-10 text-[#f5f5f7] shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close comparison modal"
          className="sticky top-0 float-right flex h-9 w-9 items-center justify-center rounded-full bg-[#2c2c2e] text-white hover:bg-[#3a3a3c] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <h2 className="text-[28px] sm:text-[38px] font-semibold tracking-[-0.02em] text-white mb-8">
          Compare MacBook Pro models.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-2xl bg-black/50 border border-white/10 p-6 space-y-4">
            <AppleImage
              src={`${APPLE_IMG}/product-viewer/modal/product-tile_macbook_proled_xdr__d81stf7ksgwi_large.png`}
              alt="MacBook Pro with PROLED XDR Display"
              className="h-[140px] mx-auto object-contain"
            />
            <div className="text-center">
              <span className="text-[12px] font-semibold text-[#ff9f0a]">New</span>
              <h3 className="text-[22px] font-semibold text-white">MacBook Pro</h3>
              <p className="text-[14px] text-[#2997ff] font-medium">PROLED XDR Display</p>
              <p className="text-[13px] text-[#a1a1a6] mt-1">
                The most advanced MacBook Pro with the world’s best laptop display.
              </p>
            </div>
            <ul className="divide-y divide-white/10 text-[14px] text-[#d1d1d6] pt-2">
              <li className="py-2.5">36.1 cm or 41.4 cm (14.2″ or 16.3″) PROLED XDR Tandem OLED</li>
              <li className="py-2.5">Up to 2,000 nits peak HDR &amp; SDR brightness · 1,00,00,000:1 contrast</li>
              <li className="py-2.5">P3 + Adobe RGB wide colour gamuts</li>
              <li className="py-2.5">Integrated Multi-Touch display + Dynamic Island</li>
              <li className="py-2.5">From 1.38 kg (3.0 lb.) for 14″ model with M5 Pro²</li>
              <li className="py-2.5">Apple M5 Pro or M5 Max chip · Up to 24 hours battery¹</li>
            </ul>
            <button
              type="button"
              onClick={() => {
                onClose();
                onBuy();
              }}
              className="w-full rounded-full bg-[#0071e3] py-2.5 text-[14px] font-medium text-white hover:bg-[#0077ed] cursor-pointer"
            >
              Buy from ₹349900.00*
            </button>
          </div>

          <div className="rounded-2xl bg-black/50 border border-white/10 p-6 space-y-4">
            <AppleImage
              src={`${APPLE_IMG}/product-viewer/modal/product-tile_macbook_pro__d6ml8tonzc4m_large.png`}
              alt="MacBook Pro Liquid Retina XDR"
              className="h-[140px] mx-auto object-contain"
            />
            <div className="text-center">
              <span className="text-[12px] font-semibold text-[#ff9f0a]">New 14″ with M6</span>
              <h3 className="text-[22px] font-semibold text-white">MacBook Pro</h3>
              <p className="text-[14px] text-[#86868b] font-medium">Liquid Retina XDR Display</p>
              <p className="text-[13px] text-[#a1a1a6] mt-1">A powerful laptop for every kind of pro.</p>
            </div>
            <ul className="divide-y divide-white/10 text-[14px] text-[#d1d1d6] pt-2">
              <li className="py-2.5">35.97 cm or 41.05 cm (14.2″ or 16.2″) Liquid Retina XDR Mini-LED</li>
              <li className="py-2.5">1,600 nits peak HDR brightness · 10,00,000:1 contrast</li>
              <li className="py-2.5">P3 wide colour gamut</li>
              <li className="py-2.5">Touch display not applicable</li>
              <li className="py-2.5">From 1.60 kg (3.5 lb.) for 14″ model with M5 Pro²</li>
              <li className="py-2.5">Apple M6, M5 Pro or M5 Max chip · Up to 24 hours battery⁵</li>
            </ul>
            <button
              type="button"
              onClick={onClose}
              className="w-full rounded-full bg-[#2c2c2e] py-2.5 text-[14px] font-medium text-white hover:bg-[#3a3a3c] cursor-pointer"
            >
              Close comparison
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* WATCH THE FILM MODAL */
export const FilmModal: React.FC<{ open: boolean; onClose: () => void }> = ({ open, onClose }) => {
  useEscapeClose(open, onClose);
  if (!open) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="MacBook Pro with PROLED XDR Display Product Film"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-lg p-4"
    >
      <div className="relative w-full max-w-[1040px] rounded-[24px] overflow-hidden bg-black border border-white/15 shadow-2xl">
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-[#161617]">
          <p className="text-[15px] font-semibold text-white">MacBook Pro with PROLED XDR Display — Film</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close film"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="aspect-video w-full bg-black">
          <AppleVideo
            src={`${APPLE_MEDIA_A}/welcome/large.mp4`}
            poster={`${APPLE_IMG}/media-hero/hero_endframe__cbmuy7bc28r6_large.jpg`}
            alt="MacBook Pro with PROLED XDR Display introduction film"
            className="w-full h-full object-cover"
            autoPlayInView
            showControls
            loop
          />
        </div>
      </div>
    </div>
  );
};

/* TECH SPECS MODAL */
export const TechSpecsModal: React.FC<{ open: boolean; onClose: () => void }> = ({ open, onClose }) => {
  useEscapeClose(open, onClose);
  if (!open) return null;
  const specs = [
    ['Display', '14.2″ or 16.3″ PROLED XDR tandem OLED with integrated Multi-Touch, 2,000 nits peak HDR & SDR, 1,00,00,000:1 contrast, P3 + Adobe RGB, ProMotion 10–120Hz, optional Nano-texture glass'],
    ['Chips', 'Apple M5 Pro (up to 18-core CPU, up to 20-core GPU, up to 64GB unified memory) or Apple M5 Max (18-core CPU, up to 40-core GPU, up to 128GB unified memory)'],
    ['Storage', '1TB to 8TB SSD (M5 Pro); 2TB to 16TB SSD (M5 Max), up to 2x faster'],
    ['Dynamic Island & Camera', 'Dynamic Island for Spotlight, Live Activities & Siri AI; 12MP Center Stage camera with Desk View & advanced video stabilisation'],
    ['Audio', 'Redesigned six-speaker sound system with 50% deeper bass, Spatial Audio & Dolby Atmos, studio-quality three-mic array'],
    ['Ports & Wireless', '3× Thunderbolt 5, HDMI, SDXC card slot, MagSafe 3, 3.5 mm headphone jack; Apple N1 wireless chip with Wi‑Fi 7 and Bluetooth 6'],
    ['Battery & Weight', 'Up to 24 hours battery life, fast charge up to 50% in 30 minutes; 1.38 kg (14″) or 1.82 kg (16″)'],
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="MacBook Pro with PROLED XDR Display Tech Specs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 overflow-y-auto"
    >
      <div className="relative w-full max-w-[780px] max-h-[88vh] overflow-y-auto rounded-[28px] bg-[#161617] border border-white/15 p-6 sm:p-10 text-[#f5f5f7] shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close tech specs"
          className="sticky top-0 float-right flex h-9 w-9 items-center justify-center rounded-full bg-[#2c2c2e] text-white hover:bg-[#3a3a3c] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
        <h2 className="text-[28px] sm:text-[36px] font-semibold tracking-[-0.02em] text-white mb-6">
          Tech Specs
        </h2>
        <dl className="divide-y divide-white/10">
          {specs.map(([label, detail]) => (
            <div key={label} className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6">
              <dt className="sm:col-span-4 text-[14px] font-semibold text-white">{label}</dt>
              <dd className="sm:col-span-8 text-[14px] leading-[1.5] text-[#a1a1a6]">{detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
};
