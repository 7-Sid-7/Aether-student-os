import React from 'react';
import { useApp } from '../../../context/AppContext';
import { Wallet, ArrowRight, TrendingDown, Plus } from 'lucide-react';
import { ProgressBar } from '../../common/ProgressBar';

export const FinanceSnapshotWidget: React.FC = () => {
  const { transactions, profile, setActiveTab, openQuickAdd } = useApp();

  const todayStr = new Date().toISOString().split('T')[0];
  const currentMonthStr = todayStr.substring(0, 7);

  const monthlyExpenses = transactions
    .filter(t => t.type === 'expense' && t.date.startsWith(currentMonthStr))
    .reduce((sum, t) => sum + t.amount, 0);

  const monthlyIncome = transactions
    .filter(t => t.type === 'income' && t.date.startsWith(currentMonthStr))
    .reduce((sum, t) => sum + t.amount, 0);

  const todayExpense = transactions
    .filter(t => t.type === 'expense' && t.date === todayStr)
    .reduce((sum, t) => sum + t.amount, 0);

  const monthlyBudget = profile.budget.monthlyLimit;
  const remainingBudget = Math.max(0, monthlyBudget - monthlyExpenses);
  const spentPercent = Math.round((monthlyExpenses / monthlyBudget) * 100);

  return (
    <div className="glass-card rounded-3xl p-6 border border-slate-800/80 flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-emerald-500/15 text-emerald-400">
              <Wallet className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white tracking-tight">Finance Snapshot</h3>
              <p className="text-xs text-slate-400">Monthly budget & spending</p>
            </div>
          </div>

          <button
            onClick={() => setActiveTab('finance')}
            className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 flex items-center gap-1"
          >
            Details <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {/* Budget Meter */}
        <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 mb-4">
          <div className="flex items-baseline justify-between mb-1.5">
            <span className="text-xs text-slate-400">Remaining Budget</span>
            <span className="text-xs font-bold text-emerald-400">
              ${remainingBudget.toFixed(2)} left
            </span>
          </div>

          <div className="text-2xl font-bold text-white tracking-tight mb-2">
            ${monthlyExpenses.toFixed(2)}{' '}
            <span className="text-xs font-normal text-slate-400">
              of ${monthlyBudget.toFixed(0)} limit ({spentPercent}%)
            </span>
          </div>

          <ProgressBar
            value={monthlyExpenses}
            max={monthlyBudget}
            color={spentPercent > 85 ? 'rose' : spentPercent > 65 ? 'amber' : 'emerald'}
            size="sm"
          />
        </div>
      </div>

      {/* Snapshot footer stats & Quick Add */}
      <div className="flex items-center justify-between pt-2 border-t border-slate-800/60">
        <div className="flex items-center gap-4 text-xs">
          <div>
            <span className="text-slate-400 block text-[10px]">Today's Spend</span>
            <span className="font-semibold text-white">${todayExpense.toFixed(2)}</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px]">Month Income</span>
            <span className="font-semibold text-emerald-400">+${monthlyIncome.toFixed(2)}</span>
          </div>
        </div>

        <button
          onClick={() => openQuickAdd('expense')}
          className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1 border border-slate-700/60 transition-all"
        >
          <Plus className="w-3.5 h-3.5" /> Log Spend
        </button>
      </div>
    </div>
  );
};
