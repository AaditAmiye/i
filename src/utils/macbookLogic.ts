export type ScreenSize = '14' | '16';
export type FinishOption = 'space-black' | 'silver';
export type ChipOption = 'm5-pro' | 'm5-max';
export type DisplayGlassOption = 'standard' | 'nano-texture';

export interface MacConfiguration {
  size: ScreenSize;
  finish: FinishOption;
  chip: ChipOption;
  glass: DisplayGlassOption;
  memoryGb: number;
  storageTb: number;
}

export interface PriceBreakdown {
  mrpInr: number;
  instantCashbackInr: number;
  netAfterCashbackInr: number;
  monthlyEmi6MoInr: number;
}

export interface BenchmarkEntry {
  label: string;
  multiplier: number;
  isBaseline?: boolean;
}

const BASE_PRICES_INR: Record<ScreenSize, Record<ChipOption, number>> = {
  '14': {
    'm5-pro': 349900,
    'm5-max': 459900,
  },
  '16': {
    'm5-pro': 399900,
    'm5-max': 499900,
  },
};

const MEMORY_UPGRADE_INR: Record<number, number> = {
  24: 0,
  36: 0,
  48: 40000,
  64: 60000,
  128: 120000,
};

const STORAGE_UPGRADE_INR: Record<number, number> = {
  1: 0,
  2: 0,
  4: 60000,
  8: 180000,
  16: 420000,
};

export const INSTANT_CASHBACK_INR = 15000;
export const NANO_TEXTURE_ADDON_INR = 15000;

export function getDefaultMemoryForChip(chip: ChipOption): number {
  return chip === 'm5-pro' ? 24 : 36;
}

export function getDefaultStorageForChip(chip: ChipOption): number {
  return chip === 'm5-pro' ? 1 : 2;
}

export function getAvailableMemoryOptions(chip: ChipOption): number[] {
  return chip === 'm5-pro' ? [24, 48, 64] : [36, 48, 64, 128];
}

export function getAvailableStorageOptions(chip: ChipOption): number[] {
  return chip === 'm5-pro' ? [1, 2, 4, 8] : [2, 4, 8, 16];
}

/**
 * Calculates Indian MRP (inclusive of all taxes), instant cashback (₹15,000),
 * and 6-month No Cost EMI rounded to nearest rupee (matching Apple IN:
 * ₹349900 - ₹15000 = ₹334900 / 6 = ₹55817/mo.).
 */
export function calculateIndiaPrice(config: MacConfiguration): PriceBreakdown {
  const base = BASE_PRICES_INR[config.size][config.chip];
  const glassAddon = config.glass === 'nano-texture' ? NANO_TEXTURE_ADDON_INR : 0;

  const baseMem = getDefaultMemoryForChip(config.chip);
  const memAddon =
    config.memoryGb <= baseMem ? 0 : (MEMORY_UPGRADE_INR[config.memoryGb] ?? 0);

  const baseStorage = getDefaultStorageForChip(config.chip);
  let storageAddon = 0;
  if (config.storageTb > baseStorage) {
    if (config.chip === 'm5-pro' && config.storageTb === 2) {
      storageAddon = 40000;
    } else if (config.chip === 'm5-pro') {
      storageAddon = (STORAGE_UPGRADE_INR[config.storageTb] ?? 0) + 40000;
    } else {
      storageAddon = STORAGE_UPGRADE_INR[config.storageTb] ?? 0;
    }
  }

  const mrpInr = base + glassAddon + memAddon + storageAddon;
  const instantCashbackInr = INSTANT_CASHBACK_INR;
  const netAfterCashbackInr = Math.max(0, mrpInr - instantCashbackInr);
  const monthlyEmi6MoInr = Math.round(netAfterCashbackInr / 6);

  return {
    mrpInr,
    instantCashbackInr,
    netAfterCashbackInr,
    monthlyEmi6MoInr,
  };
}

/**
 * Formats an amount in Apple India's exact currency notation (e.g. ₹349900.00 or ₹55817.00).
 */
export function formatAppleInr(amount: number, includeDecimals = true): string {
  const safe = Number.isFinite(amount) ? Math.max(0, amount) : 0;
  return includeDecimals ? `₹${safe.toFixed(2)}` : `₹${Math.round(safe)}`;
}

/**
 * Computes normalized bar widths (percentage 0..100) for Apple performance benchmark charts.
 * Ensures even a 1.0x baseline remains visibly proportional against a 12.0x bar.
 */
export function computeBenchmarkWidths(entries: BenchmarkEntry[]): number[] {
  if (entries.length === 0) return [];
  const maxVal = Math.max(...entries.map((e) => e.multiplier), 1);
  return entries.map((entry) => {
    const rawPct = (entry.multiplier / maxVal) * 100;
    return Math.round(Math.max(8, Math.min(100, rawPct)) * 10) / 10;
  });
}

/**
 * Wraps a carousel/gallery index cleanly in [0, total - 1].
 */
export function wrapGalleryIndex(current: number, delta: number, total: number): number {
  if (total <= 0) return 0;
  return ((current + delta) % total + total) % total;
}

/**
 * Clamps a horizontal scroll gallery index cleanly in [0, total - 1].
 */
export function clampIndex(index: number, total: number): number {
  if (total <= 0) return 0;
  return Math.max(0, Math.min(total - 1, index));
}
