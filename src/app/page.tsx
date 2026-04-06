'use client';

import { Header } from '@/components/dashboard/header';
import { SummaryCards } from '@/components/dashboard/summary-cards';
import { Charts } from '@/components/dashboard/charts';
import { TransactionsTable } from '@/components/dashboard/transactions-table';
import { Insights } from '@/components/dashboard/insights';
import { useFinanceStore } from '@/store/finance-store';
import { useEffect } from 'react';

export default function Dashboard() {
  const { darkMode } = useFinanceStore();

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Summary Cards */}
        <section>
          <SummaryCards />
        </section>

        {/* Charts */}
        <section>
          <Charts />
        </section>

        {/* Insights */}
        <section>
          <h2 className="text-xl font-semibold mb-4">Insights</h2>
          <Insights />
        </section>

        {/* Transactions Table */}
        <section>
          <TransactionsTable />
        </section>
      </main>
    </div>
  );
}
