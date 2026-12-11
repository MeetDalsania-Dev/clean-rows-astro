export const VOLUME_MIN = 1000;
export const VOLUME_MAX = 99900;
export const VOLUME_STEP = 100;
export const GROWTH_HINT_MIN = 7960;
export const GROWTH_HINT_MAX = 9900;

export const VOLUME_PACKAGES = {
  1000: {
    key: 'starter',
    name: 'Starter',
    label: '1,000 leads ($25)',
    delivery: 'Delivery about 3 hours',
    priceCents: 2500,
  },
  10000: {
    key: 'growth',
    name: 'Growth',
    label: '10,000 leads ($199)',
    delivery: 'Delivery in 24 hours',
    priceCents: 19900,
  },
  50000: {
    key: 'scale',
    name: 'Scale',
    label: '50,000 leads ($799)',
    delivery: 'Delivery in 48 hours',
    priceCents: 79900,
  },
} as const;

export function parseLeadCount(value: unknown): number {
  return Number(String(value ?? '').replace(/\D/g, ''));
}

export function clampLeadStep(value: unknown): number {
  const n = parseLeadCount(value);
  if (!Number.isFinite(n) || n <= 0) return VOLUME_MIN;
  const clamped = Math.max(VOLUME_MIN, Math.min(VOLUME_MAX, n));
  return Math.round(clamped / VOLUME_STEP) * VOLUME_STEP;
}

/**
 * Compute package/custom price in integer US cents using the same tiers as
 * Supabase public.volume_price:
 * - 1,000 to 9,900: $0.025 per lead
 * - 10,000 to 49,900: $199 + $0.02 per lead above 10,000
 * - 50,000 to 99,900: $799 + $0.016 per lead above 50,000
 */
export function volumePriceCents(value: unknown): number | null {
  const leads = typeof value === 'number' ? value : parseLeadCount(value);
  if (!Number.isInteger(leads) || leads < VOLUME_MIN || leads > VOLUME_MAX || leads % VOLUME_STEP !== 0) {
    return null;
  }
  if (leads < 10000) return (leads * 5) / 2;
  if (leads < 50000) return 19900 + (leads - 10000) * 2;
  return 79900 + ((leads - 50000) * 8) / 5;
}

export function formatUsdCents(cents: number): string {
  const whole = cents % 100 === 0;
  return '$' + (cents / 100).toLocaleString('en-US', {
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: 2,
  });
}

export interface VolumeQuote {
  isEnterprise: boolean;
  leads: number | null;
  dataPlan: string;
  cta: string;
  buttonLabel: string;
  priceCents: number | null;
  priceText: string;
  perThousandText: string;
  delivery: string;
  showGrowthHint: boolean;
  gaVolume: number | string;
  gaPrice: number | string;
}

export function quoteVolume(input: number | string): VolumeQuote {
  const raw = String(input ?? '').trim();
  const parsed = parseLeadCount(raw);
  if (raw === '100000+' || (Number.isFinite(parsed) && parsed >= 100000)) {
    return {
      isEnterprise: true,
      leads: null,
      dataPlan: '100000+',
      cta: 'home-pricing-plan-enterprise',
      buttonLabel: 'Order 100,000+ leads',
      priceCents: null,
      priceText: 'Custom quote',
      perThousandText: 'Quoted for your scope',
      delivery: 'Delivery date agreed before payment',
      showGrowthHint: false,
      gaVolume: '100000+',
      gaPrice: 'Custom quote',
    };
  }

  const leads = clampLeadStep(parsed || 10000);
  const priceCents = volumePriceCents(leads) ?? 19900;
  const pkg = leads in VOLUME_PACKAGES
    ? VOLUME_PACKAGES[leads as keyof typeof VOLUME_PACKAGES]
    : null;
  const perThousandCents = Math.round((priceCents / leads) * 1000);
  const perThousandText = `${formatUsdCents(perThousandCents)} per 1,000 leads`;

  return {
    isEnterprise: false,
    leads,
    dataPlan: String(leads),
    cta: pkg ? `home-pricing-plan-${pkg.key}` : `home-pricing-plan-custom-${leads}`,
    buttonLabel: `Order ${leads.toLocaleString('en-US')} leads`,
    priceCents,
    priceText: formatUsdCents(priceCents),
    perThousandText,
    delivery: pkg ? pkg.delivery : 'Delivery date agreed before payment',
    showGrowthHint: leads >= GROWTH_HINT_MIN && leads <= GROWTH_HINT_MAX,
    gaVolume: leads,
    gaPrice: priceCents / 100,
  };
}
