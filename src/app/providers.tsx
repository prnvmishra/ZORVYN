'use client';

import { ReactNode } from 'react';
import { useFinanceStore } from '@/store/finance-store';
import { useEffect } from 'react';
import { mockTransactions } from '@/data/mock-data';

interface ProvidersProps {
  children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  const setTransactions = useFinanceStore((state) => state.setTransactions);

  useEffect(() => {
    // Initialize with mock data if store is empty
    const currentTransactions = useFinanceStore.getState().transactions;
    if (currentTransactions.length === 0) {
      setTransactions(mockTransactions);
    }
  }, [setTransactions]);

  return <>{children}</>;
}
