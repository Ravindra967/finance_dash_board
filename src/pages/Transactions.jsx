import React, { useState, useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency, formatDate } from '../utils/formatters';
import { CATEGORIES } from '../data/mockData';
import { Plus, Search, FilterX } from 'lucide-react';
import styles from './Transactions.module.css';

const Transactions = () => {
  const { transactions, addTransaction, currentUser } = useFinance();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => {
      const matchesSearch = t.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = filterType === 'all' || t.type === filterType;
      const matchesCategory = filterCategory === 'all' || t.category === filterCategory;
      return matchesSearch && matchesType && matchesCategory;
    }).sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [transactions, searchTerm, filterType, filterCategory]);

  const handleAdd = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    addTransaction({
      userId: currentUser.id,
      amount: parseFloat(fd.get('amount')),
      date: fd.get('date'),
      category: fd.get('category'),
      type: fd.get('type'),
      description: fd.get('description')
    });
    setIsModalOpen(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1>Transactions</h1>
          <p>View and manage your financial records.</p>
        </div>
        {currentUser?.role === 'admin' && (
          <button className={styles.addButton} onClick={() => setIsModalOpen(true)}>
            <Plus size={18} />
            Add Transaction
          </button>
        )}
      </header>

      <div className={`${styles.filtersWrapper} bento-card`} style={{padding: '1rem', borderRadius: 'var(--radius-lg)'}}>
        <div className={styles.searchBox}>
          <Search size={18} className={styles.searchIcon} />
          <input 
            type="text" 
            placeholder="Search transactions..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
          <option value="all">All Categories</option>
          {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        {(searchTerm || filterType !== 'all' || filterCategory !== 'all') && (
          <button 
            className={styles.clearButton} 
            onClick={() => { setSearchTerm(''); setFilterType('all'); setFilterCategory('all'); }}
          >
            <FilterX size={16} /> Clear
          </button>
        )}
      </div>

      <div className={`${styles.tableCard} bento-card`} style={{padding: '0'}}>
        {filteredTransactions.length > 0 ? (
          <div className={styles.tableResponsive}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Description</th>
                  <th>Category</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {filteredTransactions.map(t => (
                  <tr key={t.id}>
                    <td className={styles.dateCell}>{formatDate(t.date)}</td>
                    <td className={styles.descCell}>{t.description}</td>
                    <td>
                      <span className={styles.categoryBadge}>{t.category}</span>
                    </td>
                    <td className={t.type === 'income' ? 'text-income' : 'text-expense'} style={{fontWeight: 600}}>
                      {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className={styles.emptyState}>
            <p>No transactions found matching your criteria.</p>
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className={styles.modalOverlay}>
          <div className={`${styles.modal} bento-card`}>
            <div className={styles.modalHeader}>
              <h2>Add Transaction</h2>
              <button onClick={() => setIsModalOpen(false)}>×</button>
            </div>
            <form onSubmit={handleAdd} className={styles.modalForm}>
              <div className={styles.formGroup}>
                <label>Description</label>
                <input type="text" name="description" required placeholder="E.g. Groceries" />
              </div>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label>Amount</label>
                  <input type="number" step="0.01" name="amount" required placeholder="0.00" />
                </div>
                <div className={styles.formGroup}>
                  <label>Date</label>
                  <input type="date" name="date" required defaultValue={new Date().toISOString().split('T')[0]} />
                </div>
              </div>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label>Type</label>
                  <select name="type" required>
                    <option value="expense">Expense</option>
                    <option value="income">Income</option>
                  </select>
                </div>
                <div className={styles.formGroup}>
                  <label>Category</label>
                  <select name="category" required>
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>
              <div className={styles.modalFooter}>
                <button type="button" className={styles.btnSecondary} onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className={styles.btnPrimary}>Save Transaction</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
export default Transactions;
