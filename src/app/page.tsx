'use client';

import { useState, useEffect } from 'react';
import { Header } from '@/components/dashboard/header';
import { Navigation } from '@/components/dashboard/navigation';
import { SummaryCards } from '@/components/dashboard/summary-cards';
import { Charts } from '@/components/dashboard/charts';
import { TransactionsTable } from '@/components/dashboard/transactions-table';
import { Insights } from '@/components/dashboard/insights';
import { CardsSection } from '@/components/dashboard/cards-section';
import { useFinanceStore } from '@/store/finance-store';

export default function Dashboard() {
  const { darkMode } = useFinanceStore();
  const [activeSection, setActiveSection] = useState('overview');

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    // Handle scroll to update active section
    const handleScroll = () => {
      const sections = ['overview', 'cards', 'analytics', 'insights', 'transactions'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background flex">
      <Navigation activeSection={activeSection} onSectionChange={setActiveSection} />
      
      <div className="flex-1 lg:ml-0">
        <Header />
        
        <main className="container mx-auto px-4 py-6 space-y-6">
          {/* Overview Section */}
          <section id="overview" className="scroll-mt-20">
            <h2 className="text-2xl font-bold mb-6">Dashboard Overview</h2>
            <SummaryCards />
          </section>

          {/* Cards Section */}
          <section id="cards" className="scroll-mt-20">
            <h2 className="text-2xl font-bold mb-6">Cards & Accounts</h2>
            <CardsSection />
          </section>

          {/* Analytics Section */}
          <section id="analytics" className="scroll-mt-20">
            <h2 className="text-2xl font-bold mb-6">Analytics & Visualization</h2>
            <Charts />
          </section>

          {/* Insights Section */}
          <section id="insights" className="scroll-mt-20">
            <h2 className="text-2xl font-bold mb-6">Financial Insights</h2>
            <Insights />
          </section>

          {/* Transactions Section */}
          <section id="transactions" className="scroll-mt-20">
            <h2 className="text-2xl font-bold mb-6">Transaction Management</h2>
            <TransactionsTable />
          </section>
        </main>
      </div>
    </div>
  );
}
