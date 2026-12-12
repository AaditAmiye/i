import React, { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { FOOTER_DIRECTORY, FOOTNOTES_LEGAL } from '../data/macbookData';
import { AppleLogoSvg } from './Navbar';

export const AppleFooter: React.FC = () => {
  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>({});

  const toggleSection = (title: string) => {
    setOpenAccordions((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  return (
    <footer
      id="footnotes"
      aria-label="Apple Footer"
      className="bg-[#f5f5f7] text-[#6e6e73] text-[12px] leading-[1.5] border-t border-black/10"
    >
      <div className="mx-auto max-w-[1024px] px-5 sm:px-6 py-8">
        {/* Legal Footnotes */}
        <section aria-label="Footnotes" className="border-b border-black/10 pb-6 space-y-2.5 text-[11px] sm:text-[12px]">
          {FOOTNOTES_LEGAL.map((note, idx) => (
            <p key={idx} className="text-[#6e6e73]">
              {note}
            </p>
          ))}
        </section>

        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumbs" className="flex items-center flex-wrap gap-2 py-4 text-[12px] text-[#424245]">
          <a href="#top" aria-label="Apple" className="text-[#1d1d1f] hover:opacity-75">
            <AppleLogoSvg className="w-[13px] h-[16px]" />
          </a>
          <ChevronRight className="h-3.5 w-3.5 text-[#86868b]" />
          <a href="#mac-index" className="hover:underline">
            Mac
          </a>
          <ChevronRight className="h-3.5 w-3.5 text-[#86868b]" />
          <a href="#compare" className="hover:underline">
            MacBook Pro
          </a>
          <ChevronRight className="h-3.5 w-3.5 text-[#86868b]" />
          <span className="text-[#6e6e73]">MacBook Pro with PROLED XDR Display</span>
        </nav>

        {/* Desktop 5-Column Directory */}
        <nav aria-label="Apple Directory" className="hidden md:grid grid-cols-5 gap-6 py-5">
          {FOOTER_DIRECTORY.map((group, gIdx) => (
            <div key={gIdx} className="space-y-6">
              {group.columns.map((col) => (
                <div key={col.title}>
                  <h3 className="text-[12px] font-semibold text-[#1d1d1f] mb-2">{col.title}</h3>
                  <ul className="space-y-1.5">
                    {col.links.map((link) => (
                      <li key={link}>
                        <a href="#top" className="text-[#424245] hover:underline">
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </nav>

        {/* Mobile Accordion Directory (Exact Apple iPhone Footer Behavior) */}
        <nav aria-label="Apple Directory Mobile" className="md:hidden divide-y divide-black/10 border-t border-b border-black/10 my-2">
          {FOOTER_DIRECTORY.flatMap((g) => g.columns).map((col) => {
            const isOpen = !!openAccordions[col.title];
            return (
              <div key={col.title}>
                <button
                  type="button"
                  onClick={() => toggleSection(col.title)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between py-3 text-left text-[12px] font-medium text-[#1d1d1f] cursor-pointer"
                >
                  <span>{col.title}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 text-[#6e6e73] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <ul className="pb-3 pl-3 space-y-2">
                    {col.links.map((link) => (
                      <li key={link}>
                        <a href="#top" className="text-[12px] text-[#424245] hover:underline block py-0.5">
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </nav>

        {/* India Retail Contact Line */}
        <div className="pt-5 pb-4 border-b border-black/10 text-[12px]">
          More ways to shop:{' '}
          <a href="#why-apple" className="text-[#0066cc] underline">
            Find an Apple Store
          </a>{' '}
          or{' '}
          <a href="#why-apple" className="text-[#0066cc] underline">
            other retailer
          </a>{' '}
          near you. Or call{' '}
          <a href="tel:0008000401966" className="text-[#0066cc] underline tabular-nums">
            000800 040 1966
          </a>
          .
        </div>

        {/* Bottom Copyright & India Region */}
        <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12px]">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5">
            <span>Copyright © 2026 Apple Inc. All rights reserved.</span>
            <ul className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[#424245]">
              <li>
                <a href="#footnotes" className="hover:underline">
                  Privacy Policy
                </a>
              </li>
              <li aria-hidden="true" className="text-[#d2d2d7]">|</li>
              <li>
                <a href="#footnotes" className="hover:underline">
                  Terms of Use
                </a>
              </li>
              <li aria-hidden="true" className="text-[#d2d2d7]">|</li>
              <li>
                <a href="#footnotes" className="hover:underline">
                  Sales Policy
                </a>
              </li>
              <li aria-hidden="true" className="text-[#d2d2d7]">|</li>
              <li>
                <a href="#footnotes" className="hover:underline">
                  Legal
                </a>
              </li>
              <li aria-hidden="true" className="text-[#d2d2d7]">|</li>
              <li>
                <a href="#mac-index" className="hover:underline">
                  Site Map
                </a>
              </li>
            </ul>
          </div>
          <span className="text-[#424245] font-medium">India</span>
        </div>
      </div>
    </footer>
  );
};
