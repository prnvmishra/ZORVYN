import { Transaction, DashboardStats, Category, TransactionType, MonthlyData } from '@/types';
import { clsx, type ClassValue } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

export const formatDate = (date: string): string => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(date));
};

export const calculateStats = (transactions: Transaction[]): DashboardStats => {
  const income = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const expenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const balance = income - expenses;
  
  // Calculate changes (mock data for demo)
  return {
    totalBalance: balance,
    totalIncome: income,
    totalExpenses: expenses,
    incomeChange: 12.5,
    expenseChange: -8.3,
    balanceChange: 15.7,
  };
};

export const getExpensesByCategory = (transactions: Transaction[]) => {
  const expensesByCategory = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, transaction) => {
      acc[transaction.category] = (acc[transaction.category] || 0) + transaction.amount;
      return acc;
    }, {} as Record<Category, number>);
  
  return Object.entries(expensesByCategory).map(([category, amount]) => ({
    name: category,
    value: amount,
  }));
};

export const getBalanceTrend = (transactions: Transaction[]) => {
  const sortedTransactions = [...transactions].sort((a, b) => 
    new Date(a.date).getTime() - new Date(b.date).getTime()
  );
  
  const balanceData: { date: string; balance: number }[] = [];
  let runningBalance = 0;
  
  sortedTransactions.forEach(transaction => {
    if (transaction.type === 'income') {
      runningBalance += transaction.amount;
    } else {
      runningBalance -= transaction.amount;
    }
    
    balanceData.push({
      date: formatDate(transaction.date),
      balance: runningBalance,
    });
  });
  
  return balanceData;
};

export const getMonthlyData = (transactions: Transaction[]): MonthlyData[] => {
  const monthlyData: Record<string, { income: number; expenses: number }> = {};
  
  transactions.forEach(transaction => {
    const month = new Date(transaction.date).toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short' 
    });
    
    if (!monthlyData[month]) {
      monthlyData[month] = { income: 0, expenses: 0 };
    }
    
    if (transaction.type === 'income') {
      monthlyData[month].income += transaction.amount;
    } else {
      monthlyData[month].expenses += transaction.amount;
    }
  });
  
  return Object.entries(monthlyData).map(([month, data]) => ({
    month,
    income: data.income,
    expenses: data.expenses,
    balance: data.income - data.expenses,
  }));
};

export const getHighestSpendingCategory = (transactions: Transaction[]) => {
  const expensesByCategory = getExpensesByCategory(transactions);
  return expensesByCategory.reduce((max, current) => 
    current.value > max.value ? current : max
  , { name: 'None', value: 0 });
};

export const filterTransactions = (
  transactions: Transaction[],
  search: string,
  category: Category | 'all',
  type: TransactionType | 'all'
) => {
  return transactions.filter(transaction => {
    const matchesSearch = transaction.description.toLowerCase().includes(search.toLowerCase()) ||
                         transaction.category.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'all' || transaction.category === category;
    const matchesType = type === 'all' || transaction.type === type;
    
    return matchesSearch && matchesCategory && matchesType;
  });
};

export const sortTransactions = (
  transactions: Transaction[],
  sortBy: 'date' | 'amount',
  sortOrder: 'asc' | 'desc'
) => {
  return [...transactions].sort((a, b) => {
    let comparison = 0;
    
    if (sortBy === 'date') {
      comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
    } else {
      comparison = a.amount - b.amount;
    }
    
    return sortOrder === 'asc' ? comparison : -comparison;
  });
};
