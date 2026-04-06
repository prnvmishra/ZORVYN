'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useFinanceStore } from '@/store/finance-store';
import { getHighestSpendingCategory, getMonthlyData, formatCurrency } from '@/utils/helpers';
import { TrendingUp, TrendingDown, DollarSign, Target } from 'lucide-react';

export function Insights() {
  const transactions = useFinanceStore((state) => state.transactions);
  
  const highestSpending = getHighestSpendingCategory(transactions);
  const monthlyData = getMonthlyData(transactions);
  
  const currentMonth = monthlyData[monthlyData.length - 1];
  const previousMonth = monthlyData[monthlyData.length - 2];
  
  const monthlyChange = previousMonth 
    ? ((currentMonth?.balance || 0) - previousMonth.balance) / previousMonth.balance * 100
    : 0;

  const insights = [
    {
      title: 'Highest Spending Category',
      value: highestSpending.name,
      subtitle: `${formatCurrency(highestSpending.value)} this month`,
      icon: Target,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      title: 'Monthly Balance Change',
      value: `${monthlyChange > 0 ? '+' : ''}${monthlyChange.toFixed(1)}%`,
      subtitle: monthlyChange > 0 ? 'Improvement from last month' : 'Decrease from last month',
      icon: monthlyChange > 0 ? TrendingUp : TrendingDown,
      color: monthlyChange > 0 ? 'text-green-600' : 'text-red-600',
      bgColor: monthlyChange > 0 ? 'bg-green-50' : 'bg-red-50',
    },
    {
      title: 'Average Daily Spending',
      value: formatCurrency(
        transactions
          .filter(t => t.type === 'expense')
          .reduce((sum, t) => sum + t.amount, 0) / 30
      ),
      subtitle: 'Based on last 30 days',
      icon: DollarSign,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {insights.map((insight) => {
        const Icon = insight.icon;
        
        return (
          <Card key={insight.title} className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{insight.title}</CardTitle>
              <div className={`p-2 rounded-md ${insight.bgColor}`}>
                <Icon className={`h-4 w-4 ${insight.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-lg font-semibold">{insight.value}</div>
              <p className="text-xs text-muted-foreground">{insight.subtitle}</p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
