import React from 'react';

type Category = 'unclassified' | 'personal' | 'business';

type Transaction = {
  id: string;
  mpesaText: string;
  amount: number;
  time: string;
  counterparty: string;
  category: Category;
};

const initialTransactions: Transaction[] = [
  {
    id: '1',
    amount: 3500,
    time: '09:12 AM',
    counterparty: '2547***123',
    category: 'unclassified',
    mpesaText:
      'QF32JH8T Confirmed. Ksh3,500.00 received from 2547***123 on 5/01/26 at 9:12 AM. New M-PESA balance is Ksh12,430.00.',
  },
  {
    id: '2',
    amount: 950,
    time: '11:04 AM',
    counterparty: 'Naivas Quickmart',
    category: 'unclassified',
    mpesaText:
      'RE92KF2S Confirmed. Ksh950.00 paid to Naivas Quickmart on 5/01/26 at 11:04 AM. New M-PESA balance is Ksh11,480.00.',
  },
  {
    id: '3',
    amount: 4200,
    time: '02:33 PM',
    counterparty: 'JUMIA PAY',
    category: 'unclassified',
    mpesaText:
      'PL83HFS1 Confirmed. Ksh4,200.00 received from JUMIA PAY on 5/01/26 at 2:33 PM. New M-PESA balance is Ksh15,680.00.',
  },
];

export const TransactionSwipe: React.FC = () => {
  const [transactions, setTransactions] = React.useState<Transaction[]>(initialTransactions);

  const handleCategorise = (id: string, category: Exclude<Category, 'unclassified'>) => {
    setTransactions((prev) => prev.map((t) => (t.id === id ? { ...t, category } : t)));
  };

  const unclassified = transactions.filter((t) => t.category === 'unclassified');

  if (!unclassified.length) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-800 bg-slate-900/40 p-4 text-xs text-slate-400">
        All caught up. New uncategorised M-Pesa SMS will land here so you can keep KRA and SHIF happy in under
        60 seconds.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {unclassified.map((tx) => (
        <article
          key={tx.id}
          className="group rounded-2xl border border-slate-800 bg-slate-900/80 p-3 shadow-[0_16px_40px_rgba(15,23,42,0.85)]"
        >
          <p className="text-[11px] text-slate-400 leading-snug">{tx.mpesaText}</p>
          <div className="mt-3 flex items-center justify-between text-[11px] text-slate-300">
            <div>
              <p className="font-semibold text-safaricomGreen">KES {tx.amount.toLocaleString()}</p>
              <p className="text-slate-500">
                {tx.counterparty} · {tx.time}
              </p>
            </div>
            <div className="flex gap-2 text-[10px]">
              <button
                type="button"
                onClick={() => handleCategorise(tx.id, 'personal')}
                className="rounded-full border border-slate-700 px-3 py-1 text-slate-200 bg-slate-900/60 active:scale-[0.97] transition"
              >
                Swipe left · Personal
              </button>
              <button
                type="button"
                onClick={() => handleCategorise(tx.id, 'business')}
                className="rounded-full border border-emerald-500/60 bg-emerald-500/15 px-3 py-1 text-safaricomGreen font-semibold active:scale-[0.97] transition"
              >
                Swipe right · Business
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
};


