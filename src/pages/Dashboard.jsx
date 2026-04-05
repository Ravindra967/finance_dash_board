import React, { useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import SummaryCard from '../components/Dashboard/SummaryCard';
import { formatCurrency } from '../utils/formatters';
import { Wallet, TrendingUp, TrendingDown } from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import styles from './Dashboard.module.css';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316'];

const Dashboard = () => {
  const { transactions } = useFinance();

  const { income, expense, balance, chartData, pieData } = useMemo(() => {
    let inc = 0;
    let exp = 0;
    
    const sorted = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));

    const categoryMap = {};
    const dailyMap = {};
    let runningBalance = 0;

    sorted.forEach(t => {
      if (t.type === 'income') {
        inc += t.amount;
        runningBalance += t.amount;
      } else {
        exp += t.amount;
        runningBalance -= t.amount;
        categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
      }

      const dateStr = new Date(t.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      dailyMap[dateStr] = {
        name: dateStr,
        balance: runningBalance,
      };
    });

    const chData = Object.values(dailyMap);
    const pData = Object.entries(categoryMap)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);

    return {
      income: inc,
      expense: exp,
      balance: inc - exp,
      chartData: chData,
      pieData: pData
    };
  }, [transactions]);

  return (
    <div className={styles.dashboard}>
      <header className={styles.header}>
        <h1>Dashboard Overview</h1>
        <p>A quick summary of your finances.</p>
      </header>

      <div className={styles.summaryGrid}>
        <SummaryCard 
          title="Total Balance" 
          amount={formatCurrency(balance)} 
          icon={<Wallet size={24} />} 
          color="var(--brand-primary)"
          bg="rgba(59, 130, 246, 0.15)"
        />
        <SummaryCard 
          title="Total Income" 
          amount={formatCurrency(income)} 
          icon={<TrendingUp size={24} />} 
          color="var(--status-income)"
          bg="var(--status-income-bg)"
        />
        <SummaryCard 
          title="Total Expenses" 
          amount={formatCurrency(expense)} 
          icon={<TrendingDown size={24} />} 
          color="var(--status-expense)"
          bg="var(--status-expense-bg)"
        />
      </div>

      {transactions.length === 0 ? (
        <div className={`${styles.chartCard} bento-card`} style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          No data available. Add some transactions to see insights.
        </div>
      ) : (
        <div className={styles.chartsGrid}>
          <div className={`${styles.chartCard} bento-card`}>
            <div className={styles.chartHeader}>
              <h3 className={styles.chartTitle}>Balance Trend</h3>
            </div>
            <div className={styles.chartContainer}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--brand-primary)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="var(--brand-primary)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
                  <XAxis dataKey="name" tick={{fill: 'var(--text-secondary)', fontSize: 12}} axisLine={false} tickLine={false} />
                  <YAxis tick={{fill: 'var(--text-secondary)', fontSize: 12}} axisLine={false} tickLine={false} tickFormatter={(val) => `$${val}`} />
                  <RechartsTooltip 
                    contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', borderRadius: '8px' }}
                    itemStyle={{ color: 'var(--text-primary)' }}
                  />
                  <Area type="monotone" dataKey="balance" stroke="var(--brand-primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorBalance)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className={`${styles.chartCard} bento-card`}>
            <div className={styles.chartHeader}>
              <h3 className={styles.chartTitle}>Spending by Category</h3>
            </div>
            <div className={styles.chartContainer}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <RechartsTooltip 
                    formatter={(value) => formatCurrency(value)}
                    contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', borderRadius: '8px', color: 'var(--text-primary)'}}
                    itemStyle={{ color: 'var(--text-primary)' }}
                  />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '12px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
