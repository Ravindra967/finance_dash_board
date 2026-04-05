import React, { useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency } from '../utils/formatters';
import { Award, AlertOctagon, TrendingUp, Activity } from 'lucide-react';
import styles from './Insights.module.css';

const Insights = () => {
  const { transactions } = useFinance();

  const insightsData = useMemo(() => {
    if (!transactions.length) return null;

    let totalIncome = 0;
    let totalExpense = 0;
    let biggestExpense = null;
    const categoryCount = {};
    const categorySpending = {};

    transactions.forEach(t => {
      if (t.type === 'income') {
        totalIncome += t.amount;
      } else {
        totalExpense += t.amount;
        
        categorySpending[t.category] = (categorySpending[t.category] || 0) + t.amount;
        categoryCount[t.category] = (categoryCount[t.category] || 0) + 1;
        
        if (!biggestExpense || t.amount > biggestExpense.amount) {
          biggestExpense = t;
        }
      }
    });

    const expensesOnly = Object.entries(categorySpending).sort((a, b) => b[1] - a[1]);
    const highestSpendingCategory = expensesOnly.length > 0 ? expensesOnly[0] : null;

    const frequentOnly = Object.entries(categoryCount).sort((a, b) => b[1] - a[1]);
    const mostFrequentCategory = frequentOnly.length > 0 ? frequentOnly[0] : null;

    const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpense) / totalIncome) * 100 : 0;

    return {
      highestSpendingCategory,
      biggestExpense,
      mostFrequentCategory,
      savingsRate,
      totalIncome,
      totalExpense
    };
  }, [transactions]);

  if (!insightsData) {
    return (
      <div className={styles.emptyState}>
        <p>Not enough data to generate insights.</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>Financial Insights</h1>
        <p>Observations and analytics derived from your transactions.</p>
      </header>

      <div className={styles.insightsGrid}>
        <div className={`${styles.insightCard} bento-card`}>
          <div className={styles.iconWrapper} style={{ color: 'var(--expense)', backgroundColor: 'var(--expense-glow)' }}>
            <AlertOctagon size={24} />
          </div>
          <div className={styles.insightContent}>
            <h3>Highest Spending Category</h3>
            {insightsData.highestSpendingCategory ? (
              <p>You spent <strong>{formatCurrency(insightsData.highestSpendingCategory[1])}</strong> on <span>{insightsData.highestSpendingCategory[0]}</span>, making it your top expense.</p>
            ) : <p>No expenses recorded yet.</p>}
          </div>
        </div>

        <div className={`${styles.insightCard} bento-card`}>
          <div className={styles.iconWrapper} style={{ color: '#f59e0b', backgroundColor: 'rgba(245,158,11,0.15)' }}>
            <Award size={24} />
          </div>
          <div className={styles.insightContent}>
            <h3>Biggest Single Expense</h3>
            {insightsData.biggestExpense ? (
              <p>Your largest transaction was <strong>{formatCurrency(insightsData.biggestExpense.amount)}</strong> for <span>{insightsData.biggestExpense.description}</span>.</p>
            ) : <p>No expenses recorded yet.</p>}
          </div>
        </div>

        <div className={`${styles.insightCard} bento-card`}>
          <div className={styles.iconWrapper} style={{ color: 'var(--accent-primary)', backgroundColor: 'var(--accent-glow)' }}>
            <Activity size={24} />
          </div>
          <div className={styles.insightContent}>
            <h3>Most Frequent Category</h3>
            {insightsData.mostFrequentCategory ? (
              <p>You make the most purchases in <span>{insightsData.mostFrequentCategory[0]}</span> ({insightsData.mostFrequentCategory[1]} transactions).</p>
            ) : <p>No expenses recorded yet.</p>}
          </div>
        </div>

        <div className={`${styles.insightCard} bento-card`}>
          <div className={styles.iconWrapper} style={{ color: 'var(--income)', backgroundColor: 'var(--income-glow)' }}>
            <TrendingUp size={24} />
          </div>
          <div className={styles.insightContent}>
            <h3>Net Savings Rate</h3>
            <p>You are currently saving <strong>{insightsData.savingsRate.toFixed(1)}%</strong> of your total income. {insightsData.savingsRate > 20 ? 'Great job staying above 20%!' : 'Consider reducing expenses to increase your savings rate.'}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Insights;
