import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Transaction, FilterState, UserRole } from '@/types';

interface FinanceStore {
  transactions: Transaction[];
  filters: FilterState;
  userRole: UserRole;
  darkMode: boolean;
  
  // Actions
  setTransactions: (transactions: Transaction[]) => void;
  addTransaction: (transaction: Transaction) => void;
  updateTransaction: (id: string, transaction: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  
  setFilters: (filters: Partial<FilterState>) => void;
  resetFilters: () => void;
  
  setUserRole: (role: UserRole) => void;
  toggleDarkMode: () => void;
}

const initialFilters: FilterState = {
  search: '',
  category: 'all',
  type: 'all',
  sortBy: 'date',
  sortOrder: 'desc',
};

export const useFinanceStore = create<FinanceStore>()(
  persist(
    (set, get) => ({
      transactions: [],
      filters: initialFilters,
      userRole: 'viewer',
      darkMode: false,

      setTransactions: (transactions) => set({ transactions }),

      addTransaction: (transaction) =>
        set((state) => ({
          transactions: [...state.transactions, transaction],
        })),

      updateTransaction: (id, updatedTransaction) =>
        set((state) => ({
          transactions: state.transactions.map((t) =>
            t.id === id ? { ...t, ...updatedTransaction } : t
          ),
        })),

      deleteTransaction: (id) =>
        set((state) => ({
          transactions: state.transactions.filter((t) => t.id !== id),
        })),

      setFilters: (newFilters) =>
        set((state) => ({
          filters: { ...state.filters, ...newFilters },
        })),

      resetFilters: () => set({ filters: initialFilters }),

      setUserRole: (role) => set({ userRole: role }),

      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
    }),
    {
      name: 'finance-store',
      partialize: (state) => ({
        transactions: state.transactions,
        userRole: state.userRole,
        darkMode: state.darkMode,
      }),
    }
  )
);
