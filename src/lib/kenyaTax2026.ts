export type TaxBand = {
  threshold: number;
  rate: number;
};

// NOTE: These bands are illustrative and should be checked against official KRA 2026 tables
export const KENYA_2026_TAX_BANDS: TaxBand[] = [
  { threshold: 0, rate: 0.1 }, // 10%
  { threshold: 240_000, rate: 0.15 }, // 15%
  { threshold: 400_000, rate: 0.2 }, // 20%
  { threshold: 800_000, rate: 0.25 }, // 25%
  { threshold: 1_200_000, rate: 0.30 }, // 30%
  { threshold: 2_000_000, rate: 0.32 }, // 32%
  { threshold: 3_000_000, rate: 0.35 }, // 35%
];

export function calculateGraduatedTax(annualTaxableIncome: number): number {
  if (annualTaxableIncome <= 0) return 0;

  let remaining = annualTaxableIncome;
  let tax = 0;

  for (let i = 0; i < KENYA_2026_TAX_BANDS.length; i += 1) {
    const band = KENYA_2026_TAX_BANDS[i];
    const nextBand = KENYA_2026_TAX_BANDS[i + 1];

    const upperLimit = nextBand?.threshold ?? Number.POSITIVE_INFINITY;
    const bandWidth = upperLimit - band.threshold;
    const taxableInBand = Math.max(0, Math.min(remaining, bandWidth));

    tax += taxableInBand * band.rate;
    remaining -= taxableInBand;

    if (remaining <= 0) break;
  }

  return tax;
}

export function getMonthlySafeToSpend(grossMonthlyIncome: number) {
  const annualIncome = grossMonthlyIncome * 12;
  const annualIncomeTax = calculateGraduatedTax(annualIncome);
  const monthlyIncomeTax = annualIncomeTax / 12;

  const shif = grossMonthlyIncome * 0.0275;
  const housingLevy = grossMonthlyIncome * 0.015;

  const totalDeductions = monthlyIncomeTax + shif + housingLevy;
  const safeToSpend = grossMonthlyIncome - totalDeductions;

  return {
    monthlyIncomeTax,
    shif,
    housingLevy,
    totalDeductions,
    safeToSpend,
  };
}


