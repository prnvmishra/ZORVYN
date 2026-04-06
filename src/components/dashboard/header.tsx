'use client';

import { useFinanceStore } from '@/store/finance-store';
import { Moon, Sun, Shield, Eye } from 'lucide-react';

export function Header() {
  const { userRole, setUserRole, darkMode, toggleDarkMode } = useFinanceStore();

  return (
    <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Finance Dashboard</h1>
            <p className="text-sm text-muted-foreground">
              Track your income and expenses
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Role Toggle */}
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">Role:</span>
              <div className="flex rounded-md border">
                <button
                  onClick={() => setUserRole('viewer')}
                  className={`px-3 py-1 text-sm rounded-l-md transition-colors flex items-center gap-1 ${
                    userRole === 'viewer'
                      ? 'bg-primary text-primary-foreground'
                      : 'hover:bg-muted'
                  }`}
                >
                  <Eye className="h-3 w-3" />
                  Viewer
                </button>
                <button
                  onClick={() => setUserRole('admin')}
                  className={`px-3 py-1 text-sm rounded-r-md transition-colors flex items-center gap-1 ${
                    userRole === 'admin'
                      ? 'bg-primary text-primary-foreground'
                      : 'hover:bg-muted'
                  }`}
                >
                  <Shield className="h-3 w-3" />
                  Admin
                </button>
              </div>
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-md border hover:bg-muted transition-colors"
              aria-label="Toggle dark mode"
            >
              {darkMode ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
