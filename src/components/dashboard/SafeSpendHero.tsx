import React from 'react';
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis } from 'recharts';
import { getMonthlySafeToSpend } from '../../lib/kenyaTax2026';

const mockIncomeTrend = [
  { month: 'Jan', income: 45_000 },
  { month: 'Feb', income: 52_000 },
  { month: 'Mar', income: 60_000 },
  { month: 'Apr', income: 58_000 },
  { month: 'May', income: 63_000 },
  { month: 'Jun', income: 70_000 },
];

export const SafeSpendHero: React.FC = () => {
  const latest = mockIncomeTrend[mockIncomeTrend.length - 1];
  const taxSnapshot = getMonthlySafeToSpend(latest.income);

  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-900/80 p-4 shadow-[0_18px_60px_rgba(15,23,42,0.9)]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] uppercase tracking-[0.18em] text-indigoDeep/70">
            Safe to spend today
          </p>
          <p className="mt-1 text-3xl font-semibold text-slate-50">
            KES {taxSnapshot.safeToSpend.toLocaleString('en-KE', { maximumFractionDigits: 0 })}
          </p>
          <p className="mt-1 text-[11px] text-slate-400">
            After income tax, SHIF (2.75%) &amp; housing levy (1.5%) based on your last 6 months of M-Pesa
            gig income.
          </p>
        </div>
        <div className="text-right text-[11px] text-slate-400 space-y-1">
          <p>
            Gross: <span className="text-safaricomGreen font-semibold">KES {latest.income.toLocaleString()}</span>
          </p>
          <p>Tax: KES {taxSnapshot.monthlyIncomeTax.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
          <p>SHIF: KES {taxSnapshot.shif.toFixed(0)}</p>
          <p>Levy: KES {taxSnapshot.housingLevy.toFixed(0)}</p>
        </div>
      </div>

      <div className="mt-4 h-28">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={mockIncomeTrend}>
            <defs>
              <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#16A34A" stopOpacity={0.9} />
                <stop offset="100%" stopColor="#16A34A" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="month" hide />
            <Tooltip
              contentStyle={{
                backgroundColor: '#020617',
                borderRadius: 12,
                border: '1px solid #1e293b',
                fontSize: 11,
              }}
              labelStyle={{ color: '#94a3b8' }}
              formatter={(value: number) => [`KES ${value.toLocaleString()}`, 'Gross Income']}
            />
            <Area
              type="monotone"
              dataKey="income"
              stroke="#16A34A"
              strokeWidth={2}
              fill="url(#incomeGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-3 flex items-center justify-between text-[10px] text-slate-400">
        <p>
          You&apos;re automatically reserving{' '}
          <span className="font-semibold text-safaricomGreen">
            {(taxSnapshot.totalDeductions / latest.income * 100).toFixed(1)}%
          </span>{' '}
          of gig income for compliance.
        </p>
        <p className="text-indigoDeep/60 font-semibold">2026 tax rails</p>
      </div>
    </section>
  );
};


