'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useFinanceStore } from '@/store/finance-store';
import { filterTransactions, sortTransactions, formatDate, formatCurrency } from '@/utils/helpers';
import { Search, Filter, ArrowUpDown, ArrowUp, ArrowDown, Plus, Edit, Trash2 } from 'lucide-react';
import { Transaction, Category, TransactionType } from '@/types';

export function TransactionsTable() {
  const { transactions, filters, setFilters, userRole, deleteTransaction } = useFinanceStore();
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const filteredTransactions = filterTransactions(
    transactions,
    filters.search,
    filters.category,
    filters.type
  );

  const sortedTransactions = sortTransactions(
    filteredTransactions,
    filters.sortBy,
    filters.sortOrder
  );

  const categories: Category[] = [
    'Food & Dining',
    'Transportation',
    'Shopping',
    'Entertainment',
    'Bills & Utilities',
    'Healthcare',
    'Education',
    'Travel',
    'Investments',
    'Salary',
    'Freelance',
    'Other',
  ];

  const handleSort = (sortBy: 'date' | 'amount') => {
    const newSortOrder = filters.sortBy === sortBy && filters.sortOrder === 'desc' ? 'asc' : 'desc';
    setFilters({ sortBy, sortOrder: newSortOrder });
  };

  const handleDelete = (id: string) => {
    if (userRole === 'admin') {
      deleteTransaction(id);
    }
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          Transactions
          {userRole === 'admin' && (
            <button className="px-3 py-1 text-sm bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors flex items-center gap-1">
              <Plus className="h-4 w-4" />
              Add Transaction
            </button>
          )}
        </CardTitle>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <input
              type="text"
              placeholder="Search transactions..."
              value={filters.search}
              onChange={(e) => setFilters({ search: e.target.value })}
              className="w-full pl-10 pr-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="px-3 py-2 border rounded-md hover:bg-muted transition-colors flex items-center gap-2"
            >
              <Filter className="h-4 w-4" />
              Filters
            </button>
          </div>
        </div>

        {isFilterOpen && (
          <div className="flex flex-col sm:flex-row gap-4 p-4 bg-muted rounded-md">
            <select
              value={filters.category}
              onChange={(e) => setFilters({ category: e.target.value as Category | 'all' })}
              className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">All Categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            <select
              value={filters.type}
              onChange={(e) => setFilters({ type: e.target.value as TransactionType | 'all' })}
              className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>

            <button
              onClick={() => setFilters({ category: 'all', type: 'all' })}
              className="px-3 py-2 border rounded-md hover:bg-muted transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}
      </CardHeader>

      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left p-2 font-medium">
                  <button
                    onClick={() => handleSort('date')}
                    className="flex items-center gap-1 hover:text-primary"
                  >
                    Date
                    {filters.sortBy === 'date' && (
                      filters.sortOrder === 'desc' ? <ArrowDown className="h-4 w-4" /> : <ArrowUp className="h-4 w-4" />
                    )}
                    {filters.sortBy !== 'date' && <ArrowUpDown className="h-4 w-4" />}
                  </button>
                </th>
                <th className="text-left p-2 font-medium">Description</th>
                <th className="text-left p-2 font-medium">Category</th>
                <th className="text-left p-2 font-medium">
                  <button
                    onClick={() => handleSort('amount')}
                    className="flex items-center gap-1 hover:text-primary"
                  >
                    Amount
                    {filters.sortBy === 'amount' && (
                      filters.sortOrder === 'desc' ? <ArrowDown className="h-4 w-4" /> : <ArrowUp className="h-4 w-4" />
                    )}
                    {filters.sortBy !== 'amount' && <ArrowUpDown className="h-4 w-4" />}
                  </button>
                </th>
                <th className="text-left p-2 font-medium">Type</th>
                {userRole === 'admin' && (
                  <th className="text-left p-2 font-medium">Actions</th>
                )}
              </tr>
            </thead>
            <tbody>
              {sortedTransactions.map((transaction) => (
                <tr key={transaction.id} className="border-b hover:bg-muted/50 transition-colors">
                  <td className="p-2 text-sm">{formatDate(transaction.date)}</td>
                  <td className="p-2 text-sm">{transaction.description}</td>
                  <td className="p-2 text-sm">{transaction.category}</td>
                  <td className={`p-2 text-sm font-medium ${
                    transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                  </td>
                  <td className="p-2">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      transaction.type === 'income'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {transaction.type}
                    </span>
                  </td>
                  {userRole === 'admin' && (
                    <td className="p-2">
                      <div className="flex gap-2">
                        <button className="p-1 hover:bg-muted rounded transition-colors">
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(transaction.id)}
                          className="p-1 hover:bg-muted rounded transition-colors text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>

          {sortedTransactions.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              No transactions found
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
