import React, { useEffect, useState } from 'react';
import { CheckCircle2, ChevronDown, Menu, Search, ShoppingBag, Trash2, X } from 'lucide-react';
import { GLOBAL_NAV_ITEMS } from '../data/macbookData';
import { formatAppleInr, MacConfiguration } from '../utils/macbookLogic';

export interface BagItem {
  id: string;
  config: MacConfiguration;
  mrpInr: number;
  monthlyEmi6MoInr: number;
}

interface NavbarProps {
  bagItems: BagItem[];
  onRemoveBagItem: (id: string) => void;
  onClearBag: () => void;
  onOpenBuyModal: () => void;
  onOpenCompareModal: () => void;
  onOpenSpecsModal: () => void;
}

const SEARCH_QUICK_LINKS = [
  { label: 'PROLED XDR Display', href: '#display' },
  { label: 'Touch on MacBook Pro', href: '#touch' },
  { label: 'Dynamic Island', href: '#dynamic-island' },
  { label: 'M5 Pro and M5 Max', href: '#performance' },
  { label: 'Apple Intelligence and Siri AI', href: '#ai' },
  { label: 'Compare MacBook Pro models', href: '#compare' },
  { label: 'Upgrade to PROLED XDR', href: '#upgrade' },
];

export const AppleLogoSvg: React.FC<{ className?: string }> = ({ className = 'w-[14px] h-[17px]' }) => (
  <svg viewBox="0 0 14 17" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M11.65 8.95c-.02-1.88 1.54-2.79 1.61-2.83-.88-1.29-2.25-1.46-2.73-1.48-1.15-.12-2.27.69-2.86.69-.59 0-1.5-.67-2.47-.65-1.26.02-2.44.74-3.09 1.88-1.33 2.31-.34 5.72.94 7.59.63.92 1.38 1.94 2.37 1.9.95-.04 1.32-.61 2.47-.61 1.15 0 1.48.61 2.48.59 1.03-.02 1.68-.93 2.3-1.85.73-1.06 1.03-2.1 1.04-2.15-.02-.01-2.04-.79-2.06-3.08zM9.78 3.24c.53-.64.88-1.53.78-2.42-.76.03-1.68.51-2.22 1.14-.48.56-.91 1.47-.8 2.34.85.07 1.71-.43 2.24-1.06z" />
  </svg>
);

export const Navbar: React.FC<NavbarProps> = ({
  bagItems,
  onRemoveBagItem,
  onClearBag,
  onOpenBuyModal,
  onOpenCompareModal,
  onOpenSpecsModal,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [localDropdownOpen, setLocalDropdownOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [checkoutComplete, setCheckoutComplete] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setBagOpen(false);
        setMobileMenuOpen(false);
        setLocalDropdownOpen(false);
        setCheckoutComplete(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredLinks = SEARCH_QUICK_LINKS.filter((item) =>
    item.label.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  const bagTotal = bagItems.reduce((sum, item) => sum + item.mrpInr, 0);

  return (
    <>
      {/* Global Apple Navigation Bar (scrolls naturally on mobile & desktop, just like Apple) */}
      <header className="relative z-50 bg-[#161617]/95 text-[#f5f5f7]">
        <nav
          aria-label="Global"
          className="mx-auto flex h-[44px] max-w-[1024px] items-center justify-between px-4 sm:px-6 text-[12px] tracking-[-0.01em]"
        >
          <a
            href="#top"
            aria-label="Apple"
            className="flex items-center justify-center p-2 -ml-2 text-[#f5f5f7]/90 hover:text-white transition-colors shrink-0"
          >
            <AppleLogoSvg />
          </a>

          <ul className="hidden lg:flex items-center justify-between flex-1 max-w-[780px] mx-6">
            {GLOBAL_NAV_ITEMS.map((item) => (
              <li key={item}>
                <a
                  href={item === 'Mac' ? '#top' : item === 'Store' ? '#why-apple' : '#mac-index'}
                  className="text-[#f5f5f7]/80 hover:text-white transition-colors whitespace-nowrap px-1 py-2"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setSearchOpen((prev) => !prev);
                setBagOpen(false);
                setMobileMenuOpen(false);
              }}
              aria-label="Search apple.com"
              className="flex h-10 w-10 items-center justify-center text-[#f5f5f7]/80 hover:text-white transition-colors cursor-pointer"
            >
              <Search className="h-[15px] w-[15px]" strokeWidth={1.8} />
            </button>

            <button
              type="button"
              onClick={() => {
                setBagOpen((prev) => !prev);
                setSearchOpen(false);
                setMobileMenuOpen(false);
              }}
              aria-label={`Shopping Bag${bagItems.length ? `, ${bagItems.length} item${bagItems.length > 1 ? 's' : ''}` : ''}`}
              className="relative flex h-10 w-10 items-center justify-center text-[#f5f5f7]/80 hover:text-white transition-colors cursor-pointer"
            >
              <ShoppingBag className="h-[15px] w-[15px]" strokeWidth={1.8} />
              {bagItems.length > 0 && (
                <span className="absolute top-1.5 right-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#0071e3] px-1 text-[10px] font-semibold text-white tabular-nums">
                  {bagItems.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen((prev) => !prev);
                setSearchOpen(false);
                setBagOpen(false);
              }}
              aria-label={mobileMenuOpen ? 'Close global menu' : 'Open global menu'}
              aria-expanded={mobileMenuOpen}
              className="flex lg:hidden h-10 w-10 items-center justify-center text-[#f5f5f7]/85 hover:text-white transition-colors cursor-pointer -mr-2"
            >
              {mobileMenuOpen ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
            </button>
          </div>
        </nav>

        {/* Search Drawer */}
        {searchOpen && (
          <div className="absolute left-0 right-0 top-[44px] z-50 border-b border-white/10 bg-[#161617] shadow-2xl">
            <div className="mx-auto max-w-[1024px] px-5 py-8">
              <div className="flex items-center gap-3 border-b border-white/15 pb-3">
                <Search className="h-5 w-5 text-[#86868b] shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search MacBook Pro with PROLED XDR Display"
                  aria-label="Search MacBook Pro with PROLED XDR Display"
                  autoFocus
                  className="w-full bg-transparent text-[19px] font-medium text-white placeholder-[#86868b] outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="p-2 text-[#86868b] hover:text-white cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-6">
                <p className="text-[12px] font-medium text-[#86868b] mb-3">Quick Links</p>
                <ul className="space-y-1.5">
                  {filteredLinks.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        onClick={() => {
                          setSearchOpen(false);
                          if (item.href === '#compare') onOpenCompareModal();
                        }}
                        className="block rounded-lg px-2 py-1.5 text-[14px] text-[#f5f5f7] hover:bg-white/10 transition-colors"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                  {filteredLinks.length === 0 && (
                    <li className="text-[14px] text-[#86868b] py-2">No matching sections found.</li>
                  )}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Shopping Bag Drawer */}
        {bagOpen && (
          <div className="absolute left-0 right-0 top-[44px] z-50 border-b border-white/10 bg-[#161617] shadow-2xl">
            <div className="mx-auto max-w-[1024px] px-5 py-8">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-[22px] font-semibold tracking-tight text-white">
                  {bagItems.length === 0 ? 'Your Bag is empty.' : `Bag (${bagItems.length})`}
                </h2>
                <button
                  type="button"
                  onClick={() => setBagOpen(false)}
                  aria-label="Close Shopping Bag"
                  className="p-2 text-[#86868b] hover:text-white cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {checkoutComplete ? (
                <div className="space-y-4 py-2">
                  <div className="flex items-center gap-3 text-[#30d158]">
                    <CheckCircle2 className="h-6 w-6 shrink-0" />
                    <p className="text-[17px] font-semibold text-white">Order reserved for Apple Store India pickup or delivery.</p>
                  </div>
                  <p className="text-[14px] text-[#a1a1a6]">
                    Your MacBook Pro with PROLED XDR Display configuration is confirmed with eligible ₹15000 instant cashback and 6-month No Cost EMI.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCheckoutComplete(false);
                      setBagOpen(false);
                    }}
                    className="rounded-full bg-[#0071e3] px-5 py-2.5 text-[14px] font-medium text-white hover:bg-[#0077ed] transition-colors cursor-pointer"
                  >
                    Continue exploring
                  </button>
                </div>
              ) : bagItems.length === 0 ? (
                <div className="space-y-4">
                  <p className="text-[14px] text-[#86868b]">
                    Configure your MacBook Pro with PROLED XDR Display with No Cost EMI and ₹15000 instant cashback.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setBagOpen(false);
                      onOpenBuyModal();
                    }}
                    className="rounded-full bg-[#0071e3] px-5 py-2.5 text-[14px] font-medium text-white hover:bg-[#0077ed] transition-colors cursor-pointer"
                  >
                    Buy MacBook Pro
                  </button>
                </div>
              ) : (
                <div className="space-y-5">
                  <ul className="divide-y divide-white/10">
                    {bagItems.map((item) => (
                      <li key={item.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-4">
                        <div>
                          <p className="text-[15px] font-semibold text-white">
                            {item.config.size}″ MacBook Pro with PROLED XDR Display —{' '}
                            {item.config.finish === 'space-black' ? 'Space Black' : 'Silver'}
                          </p>
                          <p className="text-[13px] text-[#86868b] mt-0.5">
                            Apple {item.config.chip === 'm5-pro' ? 'M5 Pro' : 'M5 Max'} · {item.config.memoryGb}GB unified memory ·{' '}
                            {item.config.storageTb}TB SSD ·{' '}
                            {item.config.glass === 'nano-texture' ? 'Nano-texture display' : 'Standard display'}
                          </p>
                        </div>
                        <div className="flex items-center justify-between sm:justify-end gap-4">
                          <div className="text-right tabular-nums">
                            <p className="text-[15px] font-semibold text-white">{formatAppleInr(item.mrpInr)}</p>
                            <p className="text-[12px] text-[#86868b]">
                              or {formatAppleInr(item.monthlyEmi6MoInr)}/mo. for 6 mo.‡
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveBagItem(item.id)}
                            aria-label={`Remove ${item.config.size}-inch MacBook Pro from bag`}
                            className="p-2 text-[#86868b] hover:text-white cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/15 pt-4">
                    <div className="tabular-nums">
                      <p className="text-[13px] text-[#86868b]">Total (Incl. of all taxes)</p>
                      <p className="text-[20px] font-semibold text-white">{formatAppleInr(bagTotal)}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onClearBag();
                        setCheckoutComplete(true);
                      }}
                      className="rounded-full bg-[#0071e3] px-6 py-2.5 text-[14px] font-medium text-white hover:bg-[#0077ed] transition-colors cursor-pointer"
                    >
                      Continue to Checkout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Mobile Fullscreen Global Menu */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 top-[44px] z-50 bg-[#161617] px-8 py-6 overflow-y-auto lg:hidden">
            <ul className="space-y-3">
              {GLOBAL_NAV_ITEMS.map((item) => (
                <li key={item}>
                  <a
                    href={item === 'Mac' ? '#top' : item === 'Store' ? '#why-apple' : '#mac-index'}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-1.5 text-[24px] font-semibold tracking-tight text-[#f5f5f7] hover:text-white"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>

      {/* Sticky Product Local Navigation Bar (52px desktop, 48px mobile — < 6% mobile viewport height) */}
      <nav
        aria-label="Local"
        className="sticky top-0 z-40 apple-glass-dark border-b border-white/15 text-[#f5f5f7]"
      >
        <div className="mx-auto flex h-[48px] sm:h-[52px] max-w-[1024px] items-center justify-between px-4 sm:px-6 gap-4">
          <a
            href="#top"
            className="flex items-baseline gap-1.5 text-[18px] sm:text-[21px] font-semibold tracking-[-0.02em] text-white whitespace-nowrap shrink-0"
          >
            <span>MacBook Pro</span>
            <span className="hidden sm:inline text-[12px] font-normal text-[#a1a1a6] tracking-normal">
              PROLED XDR Display
            </span>
          </a>

          <div className="flex items-center gap-4 sm:gap-6 shrink-0">
            <ul className="hidden md:flex items-center gap-6 text-[12px]">
              <li>
                <span className="text-[#86868b] cursor-default whitespace-nowrap">Overview</span>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenSpecsModal}
                  className="text-[#f5f5f7]/85 hover:text-[#2997ff] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Tech Specs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCompareModal}
                  className="text-[#f5f5f7]/85 hover:text-[#2997ff] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Compare
                </button>
              </li>
              <li>
                <a
                  href="#upgrade"
                  className="text-[#f5f5f7]/85 hover:text-[#2997ff] transition-colors whitespace-nowrap"
                >
                  Switch from PC to Mac
                </a>
              </li>
            </ul>

            <button
              type="button"
              onClick={() => setLocalDropdownOpen((prev) => !prev)}
              aria-label="Toggle local navigation"
              aria-expanded={localDropdownOpen}
              className="flex md:hidden h-9 w-9 items-center justify-center text-[#f5f5f7]/85 hover:text-white cursor-pointer"
            >
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${localDropdownOpen ? 'rotate-180' : ''}`}
              />
            </button>

            <button
              type="button"
              onClick={onOpenBuyModal}
              aria-label="Buy MacBook Pro PROLED XDR"
              className="rounded-full bg-[#0071e3] px-3.5 py-1 text-[12px] font-normal text-white hover:bg-[#0077ed] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Buy
            </button>
          </div>
        </div>

        {/* Mobile Local Nav Dropdown */}
        {localDropdownOpen && (
          <div className="md:hidden border-t border-white/10 bg-[#161617]/95 px-6 py-4 space-y-2.5 text-[14px]">
            <div className="text-[#86868b] py-1 border-b border-white/10">Overview</div>
            <button
              type="button"
              onClick={() => {
                setLocalDropdownOpen(false);
                onOpenSpecsModal();
              }}
              className="block w-full text-left py-1 text-[#f5f5f7] hover:text-[#2997ff] cursor-pointer"
            >
              Tech Specs
            </button>
            <button
              type="button"
              onClick={() => {
                setLocalDropdownOpen(false);
                onOpenCompareModal();
              }}
              className="block w-full text-left py-1 text-[#f5f5f7] hover:text-[#2997ff] cursor-pointer"
            >
              Compare
            </button>
            <a
              href="#upgrade"
              onClick={() => setLocalDropdownOpen(false)}
              className="block py-1 text-[#f5f5f7] hover:text-[#2997ff]"
            >
              Switch from PC to Mac
            </a>
          </div>
        )}
      </nav>
    </>
  );
};
