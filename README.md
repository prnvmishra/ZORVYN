# Finance Dashboard

A modern, clean, and fully responsive finance dashboard built with Next.js 14, TypeScript, and Tailwind CSS.

## 🚀 Features

### Dashboard Overview
- **Summary Cards**: Display total balance, income, and expenses with trend indicators
- **Interactive Charts**: 
  - Line chart showing balance trend over time
  - Pie chart displaying expenses by category
- **Real-time Updates**: All data updates instantly across the dashboard

### Transactions Management
- **Comprehensive Table**: View all transactions with details
- **Advanced Search**: Search by description or category
- **Smart Filtering**: Filter by category and transaction type
- **Flexible Sorting**: Sort by date or amount in ascending/descending order
- **Role-Based Actions**: Admin users can add, edit, and delete transactions

### Role-Based Access Control
- **Viewer Mode**: Read-only access to view financial data
- **Admin Mode**: Full access to manage transactions
- **Easy Toggle**: Switch between roles with a single click

### Insights Section
- **Highest Spending Category**: Identify where you spend the most
- **Monthly Comparison**: Track balance changes month-over-month
- **Average Daily Spending**: Understand your spending patterns

### Additional Features
- **Dark Mode**: Toggle between light and dark themes
- **Local Storage**: All data persists across browser sessions
- **Responsive Design**: Optimized for mobile, tablet, and desktop
- **Modern UI**: Clean, minimal design with smooth transitions

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Charts**: Recharts
- **Icons**: Lucide React
- **Utilities**: clsx

## 📁 Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Main dashboard page
│   └── providers.tsx      # App providers
├── components/            # React components
│   ├── ui/                # Reusable UI components
│   │   └── card.tsx       # Card component
│   └── dashboard/         # Dashboard-specific components
│       ├── header.tsx     # Dashboard header
│       ├── summary-cards.tsx
│       ├── charts.tsx
│       ├── transactions-table.tsx
│       └── insights.tsx
├── data/                  # Mock data
│   └── mock-data.ts       # Sample transactions
├── store/                 # State management
│   └── finance-store.ts   # Zustand store
├── types/                 # TypeScript types
│   └── index.ts           # Type definitions
└── utils/                 # Utility functions
    └── helpers.ts         # Helper functions
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd finance-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 📊 Data Management

### Mock Data
The application comes with 25 sample transactions spanning 3 months, including:
- Salary and freelance income
- Various expense categories (food, transportation, shopping, etc.)
- Realistic amounts and descriptions

### State Persistence
All data is automatically saved to localStorage and persists across:
- Browser sessions
- Page refreshes
- Role changes

### Categories
The dashboard supports 12 predefined categories:
- **Income**: Salary, Freelance
- **Expenses**: Food & Dining, Transportation, Shopping, Entertainment, Bills & Utilities, Healthcare, Education, Travel, Investments, Other

## 🎨 UI/UX Features

### Responsive Design
- **Mobile**: Optimized layout with collapsible sections
- **Tablet**: Balanced layout with proper spacing
- **Desktop**: Full-featured dashboard with optimal use of space

### Interactive Elements
- **Hover Effects**: Smooth transitions on cards and buttons
- **Loading States**: Visual feedback during operations
- **Empty States**: Helpful messages when no data is available
- **Micro-interactions**: Subtle animations for better user experience

### Accessibility
- **Semantic HTML**: Proper use of HTML5 elements
- **ARIA Labels**: Screen reader support
- **Keyboard Navigation**: Full keyboard accessibility
- **Color Contrast**: WCAG compliant color schemes

## 🔧 Customization

### Adding New Categories
1. Update the `Category` type in `src/types/index.ts`
2. Add the new category to the `categories` array in `transactions-table.tsx`
3. Update chart colors if needed

### Modifying Charts
Charts are built with Recharts and can be customized in `src/components/dashboard/charts.tsx`:
- Change colors by modifying the `COLORS` array
- Adjust chart dimensions and styling
- Add new chart types as needed

### Theme Customization
Update CSS variables in `src/app/globals.css` to customize:
- Color schemes
- Border radius
- Spacing
- Typography

## 📈 Future Enhancements

- [ ] Export functionality (CSV/JSON)
- [ ] Advanced analytics and reporting
- [ ] Budget tracking and alerts
- [ ] Multi-currency support
- [ ] Transaction categorization with AI
- [ ] Bank account integration
- [ ] Mobile app version

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙋‍♂️ Support

If you have any questions or run into issues, please open an issue on GitHub.
