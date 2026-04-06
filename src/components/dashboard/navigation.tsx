'use client';

import { useState } from 'react';
import { 
  LayoutDashboard, 
  CreditCard, 
  TrendingUp, 
  List, 
  Lightbulb, 
  Menu, 
  X 
} from 'lucide-react';
import { cn } from '@/utils/helpers';

interface NavItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  section: string;
}

const navItems: NavItem[] = [
  {
    id: 'overview',
    label: 'Overview',
    icon: LayoutDashboard,
    section: 'overview',
  },
  {
    id: 'transactions',
    label: 'Transactions',
    icon: List,
    section: 'transactions',
  },
  {
    id: 'analytics',
    label: 'Analytics',
    icon: TrendingUp,
    section: 'analytics',
  },
  {
    id: 'insights',
    label: 'Insights',
    icon: Lightbulb,
    section: 'insights',
  },
  {
    id: 'cards',
    label: 'Cards',
    icon: CreditCard,
    section: 'cards',
  },
];

interface NavigationProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

export function Navigation({ activeSection, onSectionChange }: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavClick = (section: string) => {
    onSectionChange(section);
    setIsMobileMenuOpen(false);
    
    // Scroll to section
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="lg:hidden fixed top-20 left-4 z-50 p-2 bg-background border rounded-md shadow-md hover:bg-muted transition-colors"
        aria-label="Toggle navigation menu"
      >
        {isMobileMenuOpen ? (
          <X className="h-5 w-5" />
        ) : (
          <Menu className="h-5 w-5" />
        )}
      </button>

      {/* Navigation Sidebar */}
      <nav className={cn(
        "fixed left-0 top-20 h-[calc(100vh-5rem)] w-64 bg-background border-r transition-transform duration-300 z-40",
        "lg:translate-x-0 lg:static lg:h-auto lg:w-64 lg:border-r",
        isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-4 h-full overflow-y-auto">
          <h2 className="text-lg font-semibold mb-6 text-muted-foreground">
            Navigation
          </h2>
          
          <ul className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.section;
              
              return (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavClick(item.section)}
                    className={cn(
                      "w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors text-left",
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "hover:bg-muted text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="font-medium">{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Additional Navigation Options */}
          <div className="mt-8 pt-8 border-t">
            <h3 className="text-sm font-semibold mb-4 text-muted-foreground">
              Quick Actions
            </h3>
            <div className="space-y-2">
              <button className="w-full text-left px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors">
                Export Data
              </button>
              <button className="w-full text-left px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors">
                Settings
              </button>
              <button className="w-full text-left px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors">
                Help & Support
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-30"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  );
}
