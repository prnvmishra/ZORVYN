# Finance Dashboard

A modern, feature-rich finance dashboard built with Next.js 14, TypeScript, and Tailwind CSS. This project demonstrates advanced frontend development skills with comprehensive financial data management and visualization capabilities.

## 🎯 Assignment Features Implemented

### ✅ Core Requirements
- **Dashboard Overview with Summary Cards** - Real-time display of total balance, income, and expenses with trend indicators
- **Time Based Visualization** - Interactive line chart showing balance trends over time
- **Categorical Visualization** - Dynamic pie chart displaying expense breakdown by category
- **Transaction List with Details** - Comprehensive table with complete transaction information
- **Transaction Filtering** - Advanced filtering by category and transaction type
- **Transaction Sorting and Search** - Multi-column sorting with real-time search functionality
- **Role Based UI** - Viewer/Admin modes with appropriate permission controls
- **Insights Section** - Financial analytics with spending patterns and recommendations
- **State Management** - Zustand store with localStorage persistence
- **Responsive Design** - Mobile-first design optimized for all devices

### ✅ Additional Features
- **Navigation Bar** - Responsive sidebar with smooth scroll navigation
- **Dark Mode** - Toggle between light and dark themes
- **Cards Management** - Credit/debit cards and accounts overview
- **Data Persistence** - All data saved to localStorage
- **Modern UI/UX** - Smooth transitions, hover effects, and micro-interactions

## 🛠️ Technical Implementation

### Framework & Libraries
- **Next.js 14** with App Router for modern React development
- **TypeScript** for type safety and better developer experience
- **Tailwind CSS** for utility-first styling
- **Zustand** for efficient state management
- **Recharts** for interactive data visualization
- **Lucide React** for modern iconography

### Architecture Decisions
- **Component-Based Structure** - Reusable, maintainable components
- **Custom Hooks** - Separation of concerns and logic abstraction
- **Type Safety** - Comprehensive TypeScript definitions
- **Performance Optimization** - Efficient re-renders and lazy loading
- **Accessibility** - ARIA labels and keyboard navigation support

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styles and CSS variables
│   ├── layout.tsx         # Root layout component
│   ├── page.tsx           # Main dashboard page
│   └── providers.tsx      # App-wide providers
├── components/            # React components
│   ├── ui/                # Reusable UI components
│   │   └── card.tsx       # Base card component
│   └── dashboard/         # Dashboard-specific components
│       ├── header.tsx      # Dashboard header with controls
│       ├── navigation.tsx  # Responsive navigation sidebar
│       ├── summary-cards.tsx    # Financial overview cards
│       ├── charts.tsx      # Data visualization components
│       ├── transactions-table.tsx  # Transaction management
│       ├── insights.tsx    # Financial insights section
│       └── cards-section.tsx     # Cards & accounts management
├── data/                  # Mock data
│   └── mock-data.ts       # Sample transaction data
├── store/                 # State management
│   └── finance-store.ts   # Zustand store configuration
├── types/                 # TypeScript definitions
│   └── index.ts           # Type definitions
└── utils/                 # Utility functions
    └── helpers.ts         # Helper functions and formatters
```

## 🌐 Live Demo

**Deployed Application:** https://zorvyn-zmdc.vercel.app/

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository:**
```bash
git clone https://github.com/prnvmishra/ZORVYN.git
cd ZORVYN
```

2. **Install dependencies:**
```bash
npm install
```

3. **Run development server:**
```bash
npm run dev
```

4. **Open your browser:**
```
http://localhost:3000
```

### Production Deployment

```bash
npm run build
npm start
```

## 📊 Features Deep Dive

### Dashboard Overview
- **Real-time Statistics**: Live calculation of financial metrics
- **Trend Analysis**: Month-over-month comparison with percentage changes
- **Visual Indicators**: Color-coded positive/negative trends
- **Responsive Cards**: Optimized for all screen sizes

### Data Visualization
- **Balance Trend Chart**: Interactive line chart with tooltips
- **Expense Breakdown**: Animated pie chart with category labels
- **Responsive Charts**: Auto-sizing for different viewports
- **Color Schemes**: Consistent visual hierarchy

### Transaction Management
- **Advanced Search**: Real-time filtering across multiple fields
- **Multi-criteria Filtering**: Category, type, and date range filters
- **Column Sorting**: Ascending/descending sort on date and amount
- **CRUD Operations**: Full create, read, update, delete functionality (Admin mode)

### Role-Based Access
- **Viewer Mode**: Read-only access to all financial data
- **Admin Mode**: Full transaction management capabilities
- **UI Adaptation**: Interface changes based on user role
- **Permission Controls**: Secure action handling

### Financial Insights
- **Spending Analysis**: Highest spending category identification
- **Monthly Comparisons**: Period-over-period trend analysis
- **Budget Metrics**: Average daily spending calculations
- **Actionable Insights**: Personalized financial recommendations

## 🎨 Design System

### Color Palette
- **Primary**: Blue tones for main actions and highlights
- **Success**: Green for income and positive trends
- **Warning**: Orange/amber for cautionary states
- **Error**: Red for expenses and negative trends
- **Neutral**: Gray scales for text and borders

### Typography
- **Headings**: Bold, hierarchical sizing
- **Body**: Clean, readable font stack
- **Data**: Monospace for numbers and codes

### Spacing & Layout
- **Grid System**: Responsive grid layouts
- **Component Spacing**: Consistent margin/padding scales
- **Mobile Optimization**: Touch-friendly interaction areas

## 🔧 Technical Decisions & Trade-offs

### Framework Choice: Next.js 14
**Benefits:**
- Server-side rendering capabilities
- Excellent performance out of the box
- Built-in optimizations and best practices
- Strong TypeScript integration

**Trade-offs:**
- Learning curve for App Router concepts
- More complex than plain React setup

### State Management: Zustand
**Benefits:**
- Minimal boilerplate code
- Excellent TypeScript support
- Efficient re-render optimization
- Simple API surface

**Trade-offs:**
- Smaller ecosystem than Redux
- Less middleware options

### Styling: Tailwind CSS
**Benefits:**
- Rapid development with utility classes
- Consistent design system
- Excellent responsive utilities
- Small bundle size with purging

**Trade-offs:**
- Initial learning curve
- Different mindset than traditional CSS

## 📱 Responsive Design

### Mobile (< 768px)
- Collapsible navigation with hamburger menu
- Stacked card layouts
- Horizontal scroll for tables
- Touch-optimized interactions

### Tablet (768px - 1024px)
- Sidebar navigation with overlay
- Grid-based card layouts
- Optimized table sizing
- Balanced content density

### Desktop (> 1024px)
- Fixed sidebar navigation
- Multi-column layouts
- Full table visibility
- Hover states and micro-interactions

## 🚀 Future Enhancements

### Planned Features
- **Backend Integration**: Real API endpoints and database
- **User Authentication**: Secure login and registration
- **Advanced Analytics**: More sophisticated financial metrics
- **Export Functionality**: CSV/PDF data export
- **Budget Management**: Budget setting and tracking
- **Bill Reminders**: Automated payment notifications

### Technical Improvements
- **Performance Optimization**: Code splitting and lazy loading
- **PWA Features**: Offline functionality and app-like experience
- **Testing Suite**: Comprehensive unit and integration tests
- **CI/CD Pipeline**: Automated deployment and testing

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙋‍♂️ Support & Questions

For questions, issues, or contributions:
- Create an issue on GitHub
- Review the documentation
- Check existing issues for solutions

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**
