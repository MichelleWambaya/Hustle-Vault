import React from 'react';
import { SafeSpendHero } from './components/dashboard/SafeSpendHero';
import { TransactionSwipe } from './components/transactions/TransactionSwipe';

type TabKey = 'overview' | 'transactions' | 'vault' | 'profile';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = React.useState<TabKey>('overview');

  return (
    <div className="w-full min-h-screen flex justify-center bg-slate-950/90 text-slate-50">
      <div className="w-full max-w-phone md:max-w-2xl lg:max-w-3xl min-h-screen bg-slate-950/80 backdrop-blur-md flex flex-col border-x border-slate-800">
        <header className="px-4 pt-6 pb-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                Hustle-Vault
              </p>
              <h1 className="mt-1 text-lg font-semibold text-slate-50">
                RegTech for Kenyan Gig Work
              </h1>
            </div>
            <div className="flex flex-col items-end text-right text-xs text-slate-400">
              <span className="text-safaricomGreen font-semibold">M-Pesa Linked</span>
              <span className="text-[10px]">Tax &amp; SHIF guardrails on</span>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 pb-24 space-y-4 overflow-y-auto">
          {activeTab === 'overview' && (
            <>
              <SafeSpendHero />
              <section className="mt-4">
                <h2 className="text-sm font-medium text-slate-200 mb-2">
                  Smart Inbox — Uncategorized M-Pesa
                </h2>
                <p className="text-xs text-slate-400 mb-3">
                  Swipe right for <span className="text-safaricomGreen font-semibold">Business income</span>, left
                  for <span className="text-slate-300 font-semibold">Personal</span>. We&apos;ll handle tax rules.
                </p>
                <TransactionSwipe />
              </section>
            </>
          )}

          {activeTab === 'transactions' && (
            <section className="mt-2">
              <h2 className="text-sm font-medium text-slate-200 mb-1">Transactions</h2>
              <p className="text-xs text-slate-400 mb-3">
                Deep dive into your M-Pesa flows and clean up uncategorised items.
              </p>
              <TransactionSwipe />
            </section>
          )}

          {activeTab === 'vault' && (
            <section className="mt-2 space-y-3">
              <h2 className="text-sm font-medium text-slate-200">Tax Vault</h2>
              <p className="text-xs text-slate-400">
                Move tax money into a locked vault via M-Pesa STK push. This is a stub UI ready to wire into your
                existing <code className="text-[10px] bg-slate-800 px-1 rounded">useMpesa</code> logic.
              </p>
              <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[11px] text-slate-400">Locked Tax Savings</p>
                    <p className="text-xl font-semibold text-safaricomGreen">KES 42,500</p>
                  </div>
                  <div className="text-right text-[11px] text-slate-400">
                    <p>Goal for this quarter</p>
                    <p className="text-slate-100 font-semibold">KES 60,000</p>
                  </div>
                </div>
                <button className="w-full mt-1 rounded-full bg-safaricomGreen text-slate-950 py-2.5 text-sm font-semibold shadow-lg shadow-emerald-500/25 active:scale-[0.99] transition">
                  Initiate STK Push to Vault
                </button>
                <p className="text-[10px] text-slate-500">
                  We never touch your main float — we only move pre-agreed tax money into your vault for safekeeping.
                </p>
              </div>
            </section>
          )}

          {activeTab === 'profile' && (
            <section className="mt-2 space-y-3">
              <h2 className="text-sm font-medium text-slate-200">Profile &amp; Compliance</h2>
              <p className="text-xs text-slate-400">
                Plug in your KRA PIN, SHIF details, and income streams so Hustle-Vault can stay ahead of compliance for
                you.
              </p>
              <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 text-[11px] text-slate-300 space-y-2">
                <p>
                  • KRA PIN: <span className="font-mono tracking-wide">A123456789B</span>
                </p>
                <p>• SHIF: Active</p>
                <p>• Preferred tax strategy: 30% flat withholding for gig income</p>
              </div>
            </section>
          )}
        </main>

        <nav className="fixed bottom-0 left-0 right-0 flex justify-center pb-3">
          <div className="w-full max-w-phone md:max-w-2xl lg:max-w-3xl px-4">
            <div className="flex items-center justify-between rounded-full bg-slate-950/90 border border-slate-800 px-4 py-2 text-[11px] text-slate-400">
              <button
                type="button"
                onClick={() => setActiveTab('overview')}
                className={`flex-1 flex flex-col items-center gap-0.5 ${
                  activeTab === 'overview' ? 'text-safaricomGreen' : ''
                }`}
              >
                <span className="text-xs">Overview</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('transactions')}
                className={`flex-1 flex flex-col items-center gap-0.5 ${
                  activeTab === 'transactions' ? 'text-safaricomGreen' : ''
                }`}
              >
                <span className="text-xs">Transactions</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('vault')}
                className={`flex-1 flex flex-col items-center gap-0.5 ${
                  activeTab === 'vault' ? 'text-safaricomGreen' : ''
                }`}
              >
                <span className="text-xs">Tax Vault</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('profile')}
                className={`flex-1 flex flex-col items-center gap-0.5 ${
                  activeTab === 'profile' ? 'text-safaricomGreen' : ''
                }`}
              >
                <span className="text-xs">Profile</span>
              </button>
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
};

export default App;


