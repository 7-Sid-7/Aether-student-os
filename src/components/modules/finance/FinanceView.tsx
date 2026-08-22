import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import {
  Wallet,
  ArrowUpRight,
  ArrowDownLeft,
  Plus,
  Trash2,
  PieChart,
  Calendar,
  DollarSign
} from 'lucide-react';
import { ProgressBar } from '../../common/ProgressBar';
import { Badge } from '../../common/Badge';

export const FinanceView: React.FC = () => {
  const { transactions, profile, deleteTransaction, openQuickAdd } = useApp();

  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const todayStr = new Date().toISOString().split('T')[0];
  const currentMonthStr = todayStr.substring(0, 7);

  // Month stats
  const monthlyTransactions = transactions.filter(t => t.date.startsWith(currentMonthStr));
  const totalExpenses = monthlyTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalIncome = monthlyTransactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const monthlyLimit = profile.budget.monthlyLimit;
  const remainingBudget = Math.max(0, monthlyLimit - totalExpenses);
  const spentPercent = Math.round((totalExpenses / monthlyLimit) * 100);

  // Category breakdown
  const categoryBreakdown: Record<string, number> = {};
  monthlyTransactions
    .filter(t => t.type === 'expense')
    .forEach((t) => {
      categoryBreakdown[t.category] = (categoryBreakdown[t.category] || 0) + t.amount;
    });

  const categoryEntries = Object.entries(categoryBreakdown).sort((a, b) => b[1] - a[1]);

  const filteredTransactions = transactions
    .filter(t => categoryFilter === 'all' || t.category === categoryFilter)
    .sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <Wallet className="w-6 h-6 text-emerald-400" />
            Student Personal Finance & Budget
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Track daily living expenses, course materials, stipends, and monthly limits
          </p>
        </div>

        <button
          onClick={() => openQuickAdd('expense')}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-soft hover:shadow-glow transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Log Transaction</span>
        </button>
      </div>

      {/* Top 3 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card rounded-2xl p-5 border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Remaining Budget</span>
            <span className="text-3xl font-black text-emerald-400">${remainingBudget.toFixed(2)}</span>
            <span className="text-xs text-slate-400 block mt-0.5">${totalExpenses.toFixed(2)} spent of ${monthlyLimit} cap</span>
          </div>
          <div className="p-3 rounded-2xl bg-emerald-500/15 text-emerald-400">
            <Wallet className="w-6 h-6" />
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Monthly Income</span>
            <span className="text-3xl font-black text-indigo-400">+${totalIncome.toFixed(2)}</span>
            <span className="text-xs text-slate-400 block mt-0.5">Stipends, family & freelance</span>
          </div>
          <div className="p-3 rounded-2xl bg-indigo-500/15 text-indigo-400">
            <ArrowUpRight className="w-6 h-6" />
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Monthly Outflow</span>
            <span className="text-3xl font-black text-rose-400">−${totalExpenses.toFixed(2)}</span>
            <span className="text-xs text-slate-400 block mt-0.5">{spentPercent}% of monthly allowance</span>
          </div>
          <div className="p-3 rounded-2xl bg-rose-500/15 text-rose-400">
            <ArrowDownLeft className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main 2-Column Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Category Spending Breakdown */}
        <div className="lg:col-span-5 glass-card rounded-3xl p-6 border border-slate-800/80 space-y-4">
          <div className="flex items-center gap-2">
            <PieChart className="w-5 h-5 text-indigo-400" />
            <h3 className="text-base font-bold text-white tracking-tight">Spending by Category</h3>
          </div>

          <div className="space-y-3 pt-2">
            {categoryEntries.length === 0 ? (
              <p className="text-xs text-slate-400">No expenses recorded for this month yet.</p>
            ) : (
              categoryEntries.map(([category, amount]) => {
                const percent = totalExpenses > 0 ? Math.round((amount / totalExpenses) * 100) : 0;
                return (
                  <div key={category} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-300 capitalize font-medium">{category}</span>
                      <span className="font-mono text-slate-400">
                        ${amount.toFixed(2)} ({percent}%)
                      </span>
                    </div>
                    <ProgressBar
                      value={amount}
                      max={totalExpenses}
                      color="indigo"
                      size="sm"
                    />
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right: Transactions Log Table */}
        <div className="lg:col-span-7 glass-card rounded-3xl p-6 border border-slate-800/80 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white tracking-tight">Transaction History</h3>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 text-xs focus:outline-none focus:border-indigo-500"
            >
              <option value="all">All Categories</option>
              <option value="food">Food</option>
              <option value="college">College Supplies</option>
              <option value="books">Books</option>
              <option value="transport">Transport</option>
              <option value="entertainment">Entertainment</option>
              <option value="allowance">Allowance</option>
              <option value="stipend">Stipend</option>
            </select>
          </div>

          <div className="space-y-2.5 max-h-[400px] overflow-y-auto custom-scrollbar pr-1">
            {filteredTransactions.map((tx) => (
              <div
                key={tx.id}
                className="p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-center justify-between gap-3 hover:bg-slate-800/60 transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-xl text-xs font-bold ${
                    tx.type === 'income' ? 'bg-emerald-500/15 text-emerald-400' : 'bg-rose-500/15 text-rose-400'
                  }`}>
                    {tx.type === 'income' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownLeft className="w-4 h-4" />}
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-white">{tx.description}</h4>
                    <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-0.5">
                      <span className="capitalize">{tx.category}</span>
                      <span>•</span>
                      <span>{tx.date}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className={`text-sm font-black font-mono ${
                    tx.type === 'income' ? 'text-emerald-400' : 'text-slate-200'
                  }`}>
                    {tx.type === 'income' ? '+' : '−'}${tx.amount.toFixed(2)}
                  </span>
                  <button
                    onClick={() => deleteTransaction(tx.id)}
                    className="text-slate-500 hover:text-rose-400 p-1 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
