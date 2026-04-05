# 💰 Finance Dashboard SPA

A modern, high-quality Finance Dashboard Single Page Application built as a frontend engineering assessment.

## 🚀 Features

- **Dashboard Overview**: At-a-glance financial summaries, including total balance, income, and expenses, alongside interactive charts for balance trend and spending breakdown.
- **Transactions Management**: Complete list of transactions featuring advanced filtering (by type and category) and search functionality.
- **Role-Based Access Control (RBAC)**: Simulated frontend roles. Switch between `Viewer` (read-only) and `Admin` (can add new transactions).
- **AI-style Insights**: Automatically derived insights telling you your highest spending category, biggest single expense, most frequent category, and net savings rate.
- **Data Persistence**: Fully utilizes `localStorage` to save your transactions, roles, and themes across page refreshes.
- **Premium Dark Mode**: Built-in sleek dark mode, togglable anytime with CSS Variable theming.
- **Responsive Design**: Flawlessly adapts to any screen size (mobile, tablet, desktop).

## 🛠️ Tech Stack

- **Framework**: React 18 + Vite (Blazing fast HMR and optimized builds)
- **Styling**: Pure CSS Modules & Vanilla CSS Variables (Zero external UI or CSS frameworks used, tailored custom design system for a premium feel).
- **State Management**: React Context API + Local Storage syncing.
- **Data Visualization**: Recharts (Customized charts and tooltips to match the theme).
- **Icons**: Lucide React.
- **Routing**: React Router DOM.

## 📦 Setup Instructions

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open your browser and navigate to the address shown in the terminal (usually `http://localhost:5173`).

## 🧠 Approach & Design Decisions

- **Why Vanilla CSS / CSS Modules?** To demonstrate mastery over CSS fundamentals and core design without relying on utility classes or component libraries. The design system uses variables in `index.css` to easily swap entire color palettes dynamically, allowing for a flawless Dark Mode transition without any external plugins.
- **Why Context API?** Given the scope of this SPA, external tools like Redux were unnecessary overhead. Context API beautifully manages global states like `transactions`, `theme`, and `role`. 
- **Mock Data Generation**: A robust mock data file primes the app with realistic data points to ensure the charts and insights sections load fully populated and visually stunning from the very first render.

## 🚧 Known Limitations
- Modifying or deleting existing transactions has not been implemented to keep the scope focused, though adding new transactions works seamlessly as an Admin.
- The Date filters on the Dashboard show all local data up to 3 months rather than offering a complex UI date-range picker.
