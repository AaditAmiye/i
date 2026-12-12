import React, { useEffect, useState } from 'react';
import { Plus, X } from 'lucide-react';
import {
  APPLE_IMG,
  APPLE_MEDIA_A,
  DYNAMIC_ISLAND_TABS,
  PERFORMANCE_BENCHMARKS,
} from '../data/macbookData';
import { computeBenchmarkWidths } from '../utils/macbookLogic';
import { AppleImage, AppleVideo } from './AppleMedia';
import { Reveal } from './Reveal';

export const DynamicIslandAndPerformance: React.FC = () => {
  const [diTabId, setDiTabId] = useState(DYNAMIC_ISLAND_TABS[0].id);
  const [chipTab, setChipTab] = useState<'m5-pro' | 'm5-max'>('m5-pro');
  const [perfModalOpen, setPerfModalOpen] = useState(false);

  // Modal state
  const [modalChip, setModalChip] = useState<'m5-pro' | 'm5-max'>('m5-pro');
  const [modalSize, setModalSize] = useState<'14' | '16'>('14');
  const [modalWorkloadId, setModalWorkloadId] = useState('llm');

  useEffect(() => {
    if (!perfModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPerfModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [perfModalOpen]);

  const activeDiTab =
    DYNAMIC_ISLAND_TABS.find((t) => t.id === diTabId) ?? DYNAMIC_ISLAND_TABS[0];

  const workloadList = PERFORMANCE_BENCHMARKS[modalChip][modalSize];
  const activeWorkload =
    workloadList.find((w) => w.id === modalWorkloadId) ?? workloadList[0];
  const barWidths = computeBenchmarkWidths(activeWorkload.bars);

  return (
    <>
      {/* SECTION 6: DYNAMIC ISLAND */}
      <section
        id="dynamic-island"
        aria-labelledby="dynamic-island-heading"
        className="bg-black text-[#f5f5f7] py-20 sm:py-32 border-t border-white/10 overflow-hidden"
      >
        <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
          <Reveal className="max-w-[820px]">
            <h2 id="dynamic-island-heading" className="text-[19px] sm:text-[21px] font-semibold text-[#f5f5f7]">
              Dynamic Island
            </h2>
            <p className="mt-3 text-[40px] sm:text-[60px] md:text-[72px] leading-[1.05] font-semibold tracking-[-0.025em] text-white">
              Top of screen.
              <br />
              Top of mind.
            </p>
            <p className="mt-6 text-[18px] sm:text-[21px] leading-[1.45] font-medium text-[#86868b]">
              Dynamic Island is the new home for Spotlight and Live Activities.<sup className="text-[12px]">7,8</sup>{' '}
              Just like on iPhone, it’s a quick way to see and interact with important information. You can search your
              Mac, ask a question, track an activity or control your music — all in one easy‑to‑reach place.
            </p>
          </Reveal>

          {/* Segmented Tab Bar */}
          <div className="mt-12 sm:mt-16 flex justify-center">
            <div
              role="tablist"
              aria-label="Dynamic Island features"
              className="inline-flex items-center gap-1 rounded-full bg-[#1d1d1f] p-1.5 border border-white/10"
            >
              {DYNAMIC_ISLAND_TABS.map((tab) => {
                const selected = tab.id === activeDiTab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setDiTabId(tab.id)}
                    className={`rounded-full px-5 sm:px-7 py-2.5 text-[14px] sm:text-[15px] font-medium transition-all whitespace-nowrap cursor-pointer ${
                      selected
                        ? 'bg-[#f5f5f7] text-[#1d1d1f]'
                        : 'text-[#a1a1a6] hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dynamic Island Cross-Fade Showcase */}
          <div className="mt-8 sm:mt-10">
            <div
              key={activeDiTab.id}
              role="tabpanel"
              aria-label={activeDiTab.label}
              className="animate-apple-fade flex flex-col items-center"
            >
              <div className="w-full overflow-hidden rounded-[28px] bg-[#0b0b0c] border border-white/10">
                <AppleImage
                  src={activeDiTab.image}
                  alt={activeDiTab.alt}
                  className="w-full h-[260px] sm:h-[480px] md:h-[600px] object-cover"
                  loading="eager"
                />
              </div>
              <p className="mt-4 text-[13px] font-medium text-[#86868b]">
                {activeDiTab.appCaption}
              </p>
              <p className="mt-4 max-w-[680px] text-center text-[17px] sm:text-[19px] leading-[1.48] text-[#c7c7cc]">
                {activeDiTab.description}
              </p>
              {activeDiTab.note && (
                <p className="mt-2 text-[13px] text-[#86868b] text-center">{activeDiTab.note}</p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: PERFORMANCE (M5 PRO / M5 MAX) */}
      <section
        id="performance"
        aria-labelledby="performance-heading"
        className="bg-[#050507] text-[#f5f5f7] py-20 sm:py-32 border-t border-white/10 overflow-hidden"
      >
        <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
          <Reveal className="max-w-[840px]">
            <h2 id="performance-heading" className="text-[19px] sm:text-[21px] font-semibold text-[#f5f5f7]">
              Performance
            </h2>
            <p className="mt-3 text-[40px] sm:text-[60px] md:text-[72px] leading-[1.05] font-semibold tracking-[-0.025em] text-gradient-m5">
              M5 Pro. M5 Max.
              <br />
              Power players.
            </p>
            <p className="mt-6 text-[18px] sm:text-[21px] leading-[1.45] font-medium text-[#86868b]">
              Our most powerful chips ever built for a pro laptop. Both M5 Pro and M5 Max deliver phenomenal single- and
              multithreaded CPU performance and faster unified memory — giving you the kind of speed you’ve never
              thought possible. With a powerful Neural Accelerator built into each GPU core, you can fly through AI
              tasks at mind-bending speeds. Storage is up to twice as fast<sup className="text-[12px]">9</sup> and
              configurable up to 16TB. And it’s all backed by a redesigned thermal architecture.
            </p>
          </Reveal>

          {/* Houdini 3D Performance Video */}
          <div className="mt-12 sm:mt-16">
            <div className="overflow-hidden rounded-[28px] bg-black border border-white/10 aspect-[16/9] max-h-[640px]">
              <AppleVideo
                src={`${APPLE_MEDIA_A}/performance/large.mp4`}
                poster={`${APPLE_IMG}/performance/performance_hero__clhig6tasxyu_large.jpg`}
                alt="3D cityscape expanding inside Houdini on Space Black MacBook Pro with PROLED XDR Display"
                className="w-full h-full object-cover"
                autoPlayInView
                showControls
              />
            </div>
            <div className="mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
              <p className="text-[13px] font-medium text-[#86868b] shrink-0">Houdini</p>
              <p className="max-w-[740px] text-[16px] sm:text-[18px] leading-[1.52] text-[#a1a1a6]">
                Run graphics-intensive workflows with responsiveness that keeps up with your imagination. The M5 Pro and
                M5 Max chips each feature a GPU with enhanced shader cores and a third-generation ray-tracing engine, so
                3D modelling is crisper and clearer than ever. And Dynamic Caching optimises on-chip memory to
                significantly increase GPU utilisation — providing a performance boost for apps like Blender, Unity
                Editor and AAA games.
              </p>
            </div>
          </div>

          {/* Interactive M5 Pro vs M5 Max Chip Switcher */}
          <div className="mt-16 sm:mt-24">
            <div className="flex justify-center mb-8">
              <div
                role="tablist"
                aria-label="Apple silicon chips"
                className="inline-flex items-center gap-1 rounded-full bg-[#1d1d1f] p-1.5 border border-white/10"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={chipTab === 'm5-pro'}
                  onClick={() => setChipTab('m5-pro')}
                  className={`rounded-full px-6 py-2.5 text-[15px] font-medium transition-all cursor-pointer whitespace-nowrap ${
                    chipTab === 'm5-pro' ? 'bg-[#f5f5f7] text-[#1d1d1f]' : 'text-[#a1a1a6] hover:text-white'
                  }`}
                >
                  M5 Pro
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={chipTab === 'm5-max'}
                  onClick={() => setChipTab('m5-max')}
                  className={`rounded-full px-6 py-2.5 text-[15px] font-medium transition-all cursor-pointer whitespace-nowrap ${
                    chipTab === 'm5-max' ? 'bg-[#f5f5f7] text-[#1d1d1f]' : 'text-[#a1a1a6] hover:text-white'
                  }`}
                >
                  M5 Max
                </button>
              </div>
            </div>

            <div
              key={chipTab}
              className="animate-apple-fade overflow-hidden rounded-[28px] bg-[#161617] border border-white/10 grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              <div className="lg:col-span-7 bg-black">
                <AppleImage
                  src={
                    chipTab === 'm5-pro'
                      ? `${APPLE_IMG}/performance/performance_m5_pro__ghlfqzg5fo2u_large.jpg`
                      : `${APPLE_IMG}/performance/performance_m5_max__bgackx318lw2_large.jpg`
                  }
                  alt={chipTab === 'm5-pro' ? 'Nuke by Foundry running on M5 Pro' : 'Maxon Cinema 4D running on M5 Max'}
                  className="w-full h-full min-h-[260px] sm:min-h-[380px] object-cover"
                />
              </div>
              <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between gap-8">
                <div>
                  <div className="flex items-center gap-4 mb-6">
                    <AppleImage
                      src={
                        chipTab === 'm5-pro'
                          ? `${APPLE_IMG}/performance/performance_chip_m5_pro__f9ylvjewp5qq_large.png`
                          : `${APPLE_IMG}/performance/performance_chip_m5_max__mcbsig9galuu_large.png`
                      }
                      alt={chipTab === 'm5-pro' ? 'Apple M5 Pro chip' : 'Apple M5 Max chip'}
                      className="h-16 w-16 object-contain rounded-xl"
                    />
                    <div>
                      <p className="text-[12px] font-medium text-[#86868b]">
                        {chipTab === 'm5-pro' ? 'Nuke by Foundry' : 'Maxon Cinema 4D'}
                      </p>
                      <h3 className="text-[28px] font-semibold tracking-tight text-white">
                        {chipTab === 'm5-pro' ? 'M5 Pro' : 'M5 Max'}
                      </h3>
                    </div>
                  </div>
                  <p className="text-[17px] leading-[1.5] text-[#c7c7cc]">
                    {chipTab === 'm5-pro'
                      ? 'M5 Pro delivers game-changing power for scientists, engineers, software developers and creative pros tackling intensive projects.'
                      : 'Our most powerful chip ever built for a pro laptop. M5 Max is perfect for 3D VFX artists, AI developers and film composers.'}
                  </p>
                </div>

                <div className="border-t border-white/10 pt-6">
                  <p className="text-[14px] text-[#86868b]">Up to</p>
                  <p className="text-[36px] sm:text-[42px] font-semibold tracking-[-0.025em] text-gradient-m5 tabular-nums">
                    {chipTab === 'm5-pro' ? '10.9x faster' : '12x faster'}
                  </p>
                  <p className="text-[15px] text-[#a1a1a6]">
                    {chipTab === 'm5-pro' ? 'than M1 Pro¹⁰' : 'than M1 Max¹¹'}
                  </p>
                </div>
              </div>
            </div>

            {/* Explore M5 Pro and M5 Max Modal Trigger */}
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => {
                  setModalChip(chipTab);
                  setPerfModalOpen(true);
                }}
                className="inline-flex items-center gap-3 rounded-full bg-[#1d1d1f] hover:bg-[#2a2a2e] border border-white/10 px-6 py-3.5 text-[16px] sm:text-[17px] font-medium text-[#f5f5f7] transition-colors cursor-pointer"
              >
                <span>Explore M5 Pro and M5 Max</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0071e3] text-white">
                  <Plus className="h-4 w-4" strokeWidth={2.4} />
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* PERFORMANCE DEEP-DIVE BENCHMARKS MODAL */}
      {perfModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Explore M5 Pro and M5 Max performance benchmarks"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPerfModalOpen(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-6 overflow-y-auto"
        >
          <div className="relative w-full max-w-[920px] max-h-[90vh] overflow-y-auto rounded-[28px] bg-[#161617] border border-white/15 p-6 sm:p-10 text-[#f5f5f7] shadow-2xl">
            <button
              type="button"
              onClick={() => setPerfModalOpen(false)}
              aria-label="Close M5 Pro and M5 Max modal"
              className="sticky top-0 float-right z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#2c2c2e] text-white hover:bg-[#3a3a3c] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <p className="text-[14px] font-semibold text-[#86868b]">Performance</p>
            <h3 className="mt-1 text-[32px] sm:text-[44px] leading-[1.08] font-semibold tracking-[-0.025em] text-white">
              M5 Pro. M5 Max. Power players.
            </h3>

            {/* Chip Selector in Modal */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex rounded-full bg-[#262629] p-1 border border-white/10">
                <button
                  type="button"
                  onClick={() => setModalChip('m5-pro')}
                  className={`rounded-full px-5 py-2 text-[14px] font-medium transition-colors cursor-pointer ${
                    modalChip === 'm5-pro' ? 'bg-white text-[#1d1d1f]' : 'text-[#a1a1a6] hover:text-white'
                  }`}
                >
                  M5 Pro
                </button>
                <button
                  type="button"
                  onClick={() => setModalChip('m5-max')}
                  className={`rounded-full px-5 py-2 text-[14px] font-medium transition-colors cursor-pointer ${
                    modalChip === 'm5-max' ? 'bg-white text-[#1d1d1f]' : 'text-[#a1a1a6] hover:text-white'
                  }`}
                >
                  M5 Max
                </button>
              </div>

              <div className="inline-flex rounded-full bg-[#262629] p-1 border border-white/10">
                <button
                  type="button"
                  onClick={() => setModalSize('14')}
                  className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                    modalSize === '14' ? 'bg-[#0071e3] text-white' : 'text-[#a1a1a6] hover:text-white'
                  }`}
                >
                  MacBook Pro 14″
                </button>
                <button
                  type="button"
                  onClick={() => setModalSize('16')}
                  className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                    modalSize === '16' ? 'bg-[#0071e3] text-white' : 'text-[#a1a1a6] hover:text-white'
                  }`}
                >
                  MacBook Pro 16″
                </button>
              </div>
            </div>

            {/* Chip Specs Summary */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center rounded-2xl bg-black/50 border border-white/10 p-5">
              <div className="md:col-span-5 overflow-hidden rounded-xl">
                <AppleImage
                  src={
                    modalChip === 'm5-pro'
                      ? `${APPLE_IMG}/performance/modal/performance_modal_m5_pro__fhhmxsoghdym_large.jpg`
                      : `${APPLE_IMG}/performance/modal/performance_modal_m5_max__cjv597y6nrrm_large.jpg`
                  }
                  alt={modalChip === 'm5-pro' ? 'DaVinci Resolve Studio on M5 Pro' : 'Rhino 3D on M5 Max'}
                  className="w-full h-[180px] object-cover"
                />
              </div>
              <div className="md:col-span-7 space-y-3">
                <p className="text-[14px] leading-[1.5] text-[#c7c7cc]">
                  {modalChip === 'm5-pro'
                    ? 'For those who push the limits, M5 Pro speeds up compiling code, sequencing DNA and editing multiple streams of 8K ProRes video. Starts with 1TB storage.'
                    : 'M5 Max is designed for the most extreme workflows — run LLMs with hundreds of billions of parameters entirely on device and rip through 8K post-production. Starts at 2TB storage.'}
                </p>
                <div className="grid grid-cols-3 gap-3 pt-2 border-t border-white/10 text-[13px] font-semibold text-white">
                  <div>{modalChip === 'm5-pro' ? 'Up to 18‑core CPU' : '18‑core CPU'}</div>
                  <div>{modalChip === 'm5-pro' ? 'Up to 20‑core GPU' : 'Up to 40‑core GPU'}</div>
                  <div>{modalChip === 'm5-pro' ? 'Up to 64GB unified memory' : 'Up to 128GB unified memory'}</div>
                </div>
              </div>
            </div>

            {/* 6 Workload Selector Buttons */}
            <div className="mt-8">
              <p className="text-[15px] font-semibold text-white mb-3">
                {modalChip === 'm5-pro' ? 'M5 Pro' : 'M5 Max'} compared to previous MacBook Pro models.
              </p>
              <div className="flex flex-wrap gap-2">
                {workloadList.map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => setModalWorkloadId(w.id)}
                    className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors cursor-pointer ${
                      activeWorkload.id === w.id
                        ? 'bg-white text-[#1d1d1f]'
                        : 'bg-[#262629] text-[#a1a1a6] hover:text-white'
                    }`}
                  >
                    {w.label}
                  </button>
                ))}
              </div>

              {/* Animated Benchmark Bar Chart */}
              <div className="mt-6 rounded-2xl bg-black/60 border border-white/10 p-5 sm:p-7">
                <h4 className="text-[17px] font-semibold text-white mb-6">
                  {activeWorkload.headline}
                  <sup className="text-[11px] text-[#86868b] ml-0.5">{activeWorkload.footnote}</sup>
                </h4>
                <div className="space-y-5">
                  {activeWorkload.bars.map((bar, idx) => (
                    <div key={bar.label}>
                      <div className="flex items-center justify-between text-[13px] sm:text-[14px] mb-1.5 gap-3">
                        <span className={idx === 0 ? 'font-semibold text-white' : 'text-[#a1a1a6]'}>
                          {bar.label}
                        </span>
                        <span
                          className={`tabular-nums shrink-0 font-semibold ${
                            idx === 0 ? 'text-[#2997ff] text-[16px]' : 'text-[#86868b]'
                          }`}
                        >
                          {bar.isBaseline ? '1x (baseline)' : `${bar.multiplier.toFixed(1)}x`}
                        </span>
                      </div>
                      <div className="h-3 w-full rounded-full bg-white/10 overflow-hidden">
                        <div
                          style={{ width: `${barWidths[idx]}%` }}
                          className={`h-full rounded-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                            idx === 0
                              ? 'bg-gradient-to-r from-[#0071e3] via-[#2997ff] to-[#64d2ff]'
                              : idx === 1
                              ? 'bg-[#636366]'
                              : 'bg-[#3a3a3c]'
                          }`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
