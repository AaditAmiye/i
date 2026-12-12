import React, { useState } from 'react';
import {
  APPLE_IMG,
  AUDIO_CAMERA_TABS,
  PORTS_ITEMS,
  SECURITY_CARDS,
  WORKFLOW_TABS,
} from '../data/macbookData';
import { AppleImage } from './AppleMedia';
import { Reveal } from './Reveal';

export const WorkflowsAudioPortsSecurity: React.FC = () => {
  const [workflowId, setWorkflowId] = useState(WORKFLOW_TABS[0].id);
  const [audioCamId, setAudioCamId] = useState(AUDIO_CAMERA_TABS[0].id);

  const activeWorkflow = WORKFLOW_TABS.find((w) => w.id === workflowId) ?? WORKFLOW_TABS[0];
  const activeAudioCam = AUDIO_CAMERA_TABS.find((a) => a.id === audioCamId) ?? AUDIO_CAMERA_TABS[0];

  return (
    <>
      {/* SECTION 10: PRO WORKFLOWS */}
      <section
        id="workflows"
        aria-labelledby="workflows-heading"
        className="bg-black text-[#f5f5f7] py-20 sm:py-32 border-t border-white/10 overflow-hidden"
      >
        <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
          <Reveal className="max-w-[840px]">
            <h2 id="workflows-heading" className="text-[19px] sm:text-[21px] font-semibold text-[#f5f5f7]">
              Pro Workflows
            </h2>
            <p className="mt-3 text-[40px] sm:text-[60px] md:text-[72px] leading-[1.05] font-semibold tracking-[-0.025em] text-white">
              Super. Natural.
            </p>
            <p className="mt-6 text-[18px] sm:text-[21px] leading-[1.45] font-medium text-[#86868b]">
              Whether you’re a designer or a coder, the combination of incredible processing power and advanced display
              capabilities will work wonders for your workflow. The display offers calibration and industry-standard
              reference modes for filmmakers, photographers and graphic designers. And macOS makes the most of the
              graphics, memory and machine learning capabilities of Apple silicon, so your apps perform their best.
            </p>
          </Reveal>

          {/* 10-Category Scrollable Workflow Tab Strip */}
          <div className="mt-12 sm:mt-16 overflow-x-auto no-scrollbar pb-2">
            <div
              role="tablist"
              aria-label="Pro Workflows categories"
              className="inline-flex items-center gap-1.5 sm:gap-2 border-b border-white/15 pb-3 min-w-max"
            >
              {WORKFLOW_TABS.map((tab) => {
                const selected = tab.id === activeWorkflow.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setWorkflowId(tab.id)}
                    className={`rounded-full px-4 py-2 text-[14px] sm:text-[15px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      selected
                        ? 'bg-[#f5f5f7] text-[#1d1d1f]'
                        : 'text-[#86868b] hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Workflow Active Panel */}
          <div
            key={activeWorkflow.id}
            role="tabpanel"
            aria-label={activeWorkflow.label}
            className="animate-apple-fade mt-8"
          >
            <div className="overflow-hidden rounded-[28px] bg-[#0b0b0c] border border-white/10">
              <AppleImage
                src={activeWorkflow.image}
                alt={`${activeWorkflow.appName} on MacBook Pro with PROLED XDR Display`}
                className="w-full h-[250px] sm:h-[460px] md:h-[580px] object-cover"
                loading="eager"
              />
            </div>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start">
              <p className="md:col-span-3 text-[13px] font-medium text-[#86868b] pt-1">
                {activeWorkflow.appName}
              </p>
              <div className="md:col-span-9 max-w-[720px]">
                <h3 className="text-[20px] sm:text-[22px] font-semibold text-white">
                  {activeWorkflow.heading}
                </h3>
                <p className="mt-2.5 text-[16px] sm:text-[17px] leading-[1.52] text-[#a1a1a6]">
                  {activeWorkflow.copy}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11: AUDIO AND CAMERA */}
      <section
        id="audio-camera"
        aria-labelledby="audio-camera-heading"
        className="bg-[#050507] text-[#f5f5f7] py-20 sm:py-32 border-t border-white/10 overflow-hidden"
      >
        <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
          <Reveal className="max-w-[840px]">
            <h2 id="audio-camera-heading" className="text-[19px] sm:text-[21px] font-semibold text-[#f5f5f7]">
              Audio and Camera
            </h2>
            <p className="mt-3 text-[40px] sm:text-[60px] md:text-[72px] leading-[1.05] font-semibold tracking-[-0.025em] text-white">
              The best audio system in a laptop. Mic drop.
            </p>
            <p className="mt-6 text-[18px] sm:text-[21px] leading-[1.45] font-medium text-[#86868b]">
              Redesigned woofers and tweeters coupled with a high-quality camera and advanced mics ensure that you’ll
              look and sound like a pro — even when you’re on the go.
            </p>
          </Reveal>

          <div className="mt-12 flex justify-center">
            <div
              role="tablist"
              aria-label="Audio and Camera tabs"
              className="inline-flex items-center gap-1 rounded-full bg-[#1d1d1f] p-1.5 border border-white/10"
            >
              {AUDIO_CAMERA_TABS.map((tab) => {
                const selected = tab.id === activeAudioCam.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setAudioCamId(tab.id)}
                    className={`rounded-full px-7 py-2.5 text-[15px] font-medium transition-all whitespace-nowrap cursor-pointer ${
                      selected ? 'bg-[#f5f5f7] text-[#1d1d1f]' : 'text-[#a1a1a6] hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            key={activeAudioCam.id}
            role="tabpanel"
            aria-label={activeAudioCam.label}
            className="animate-apple-fade mt-8"
          >
            <div className="overflow-hidden rounded-[28px] bg-black border border-white/10">
              <AppleImage
                src={activeAudioCam.image}
                alt={activeAudioCam.alt}
                className="w-full h-[260px] sm:h-[460px] md:h-[580px] object-cover"
                loading="eager"
              />
            </div>
            <div className="mt-6 max-w-[700px] mx-auto text-center">
              <h3 className="text-[22px] font-semibold text-white">{activeAudioCam.heading}</h3>
              <p className="mt-3 text-[16px] sm:text-[18px] leading-[1.52] text-[#a1a1a6]">{activeAudioCam.copy}</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12: PORTS AND CONNECTIVITY */}
      <section
        id="ports"
        aria-labelledby="ports-heading"
        className="bg-black text-[#f5f5f7] py-20 sm:py-32 border-t border-white/10 overflow-hidden"
      >
        <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
          <Reveal className="max-w-[840px]">
            <h2 id="ports-heading" className="text-[19px] sm:text-[21px] font-semibold text-[#f5f5f7]">
              Ports and Connectivity
            </h2>
            <p className="mt-3 text-[40px] sm:text-[60px] md:text-[72px] leading-[1.05] font-semibold tracking-[-0.025em] text-white">
              Plug in.
              <br />
              Go all out.
            </p>
            <p className="mt-6 text-[18px] sm:text-[21px] leading-[1.45] font-medium text-[#86868b]">
              With a versatile array of ports, MacBook Pro is built for a wide range of workflows. Models with M5 Pro
              support up to three external displays over a single Thunderbolt 5 port, and models with M5 Max support up
              to four. So you can build a workspace that works the way you need it to. And the Apple-designed N1
              wireless chip supports Wi‑Fi 7<sup className="text-[12px]">3</sup> and Bluetooth 6 for seamless
              connectivity.
            </p>
          </Reveal>

          {/* Top-Down MacBook Pro Ports Hardware Visual */}
          <Reveal className="mt-12 sm:mt-16 overflow-hidden rounded-[28px] bg-[#08080a] border border-white/10">
            <AppleImage
              src={`${APPLE_IMG}/ports/ports_hardware__eocna797qcgi_large.jpg`}
              alt="16-inch MacBook Pro with PROLED XDR Display Space Black showing MagSafe 3, Thunderbolt 5, Headphone jack, HDMI and SDXC ports"
              className="w-full h-[240px] sm:h-[420px] md:h-[520px] object-cover"
            />
          </Reveal>

          {/* 6 Port Icons Grid */}
          <div className="mt-12 sm:mt-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
            {PORTS_ITEMS.map((port) => (
              <div
                key={port.label}
                className="flex flex-col items-center text-center rounded-2xl bg-[#161617] border border-white/10 p-5"
              >
                <AppleImage
                  src={port.icon}
                  alt={port.label}
                  className="h-10 w-10 object-contain mb-3.5"
                />
                <span className="text-[14px] font-medium text-[#f5f5f7] leading-snug">{port.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 13: SECURITY */}
      <section
        id="security"
        aria-labelledby="security-heading"
        className="bg-[#050507] text-[#f5f5f7] py-20 sm:py-32 border-t border-white/10 overflow-hidden"
      >
        <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
          <Reveal className="max-w-[840px]">
            <h2 id="security-heading" className="text-[19px] sm:text-[21px] font-semibold text-[#f5f5f7]">
              Security
            </h2>
            <p className="mt-3 text-[40px] sm:text-[60px] md:text-[72px] leading-[1.05] font-semibold tracking-[-0.025em] text-white">
              No compromises.
            </p>
            <p className="mt-6 text-[18px] sm:text-[21px] leading-[1.45] font-medium text-[#86868b]">
              Security starts with Apple silicon and extends to the macOS architecture. This deep integration of
              hardware and software, along with automatic updates and built-in antivirus protection, helps keep MacBook
              Pro stable and secure for the long term. At the heart of MacBook Pro is the Secure Enclave, a dedicated
              security subsystem that’s separate from the main processor. It keeps your most sensitive data, including
              encryption keys and biometric information, fully isolated from the rest of the system — the same
              protection that powers Touch ID and Find My.
            </p>
          </Reveal>

          {/* Security Hero */}
          <div className="mt-12 sm:mt-16 overflow-hidden rounded-[28px] bg-black border border-white/10">
            <AppleImage
              src={`${APPLE_IMG}/security/security_hero__f04iahymkg66_large.jpg`}
              alt="MacBook Pro with PROLED XDR Display showing Safari Touch ID authentication prompt"
              className="w-full h-[260px] sm:h-[460px] md:h-[580px] object-cover"
            />
          </div>

          {/* 4 Security Cards Grid */}
          <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {SECURITY_CARDS.map((card) => (
              <article
                key={card.title}
                className="overflow-hidden rounded-[28px] bg-[#161617] border border-white/10 flex flex-col"
              >
                <div className="aspect-[16/10] bg-black overflow-hidden">
                  <AppleImage src={card.image} alt={card.alt} className="w-full h-full object-cover" />
                </div>
                <div className="p-6 sm:p-8 flex-1">
                  <h3 className="text-[20px] font-semibold text-white">{card.title}</h3>
                  <p className="mt-2.5 text-[15px] sm:text-[16px] leading-[1.5] text-[#a1a1a6]">{card.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
