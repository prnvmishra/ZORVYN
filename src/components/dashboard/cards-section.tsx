'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CreditCard, Wallet, Banknote, Shield } from 'lucide-react';
import { formatCurrency } from '@/utils/helpers';

export function CardsSection() {
  const cards = [
    {
      id: '1',
      name: 'Primary Card',
      type: 'Credit Card',
      balance: 2500,
      limit: 10000,
      color: 'bg-gradient-to-r from-blue-500 to-blue-600',
      icon: CreditCard,
    },
    {
      id: '2',
      name: 'Savings Account',
      type: 'Debit Card',
      balance: 15000,
      limit: null,
      color: 'bg-gradient-to-r from-green-500 to-green-600',
      icon: Wallet,
    },
    {
      id: '3',
      name: 'Business Card',
      type: 'Credit Card',
      balance: 800,
      limit: 5000,
      color: 'bg-gradient-to-r from-purple-500 to-purple-600',
      icon: Banknote,
    },
    {
      id: '4',
      name: 'Emergency Fund',
      type: 'Savings',
      balance: 50000,
      limit: null,
      color: 'bg-gradient-to-r from-orange-500 to-orange-600',
      icon: Shield,
    },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {cards.map((card) => {
        const Icon = card.icon;
        
        return (
          <Card key={card.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Icon className="h-5 w-5" />
                  {card.name}
                </div>
                <span className="text-sm text-muted-foreground">{card.type}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className={`${card.color} rounded-lg p-6 text-white mb-4`}>
                <div className="text-2xl font-bold mb-2">
                  {formatCurrency(card.balance)}
                </div>
                {card.limit && (
                  <div className="text-sm opacity-90">
                    Available: {formatCurrency(card.limit - card.balance)}
                  </div>
                )}
              </div>
              
              {card.limit && (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Usage</span>
                    <span>{((card.balance / card.limit) * 100).toFixed(1)}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(card.balance / card.limit) * 100}%` }}
                    />
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
