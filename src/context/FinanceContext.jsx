import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialMockTransactions, MOCK_USERS } from '../data/mockData';

const FinanceContext = createContext();

export const FinanceProvider = ({ children }) => {
  // Theme state
  const [theme, setTheme] = useState(() => localStorage.getItem('finance-theme') || 'dark');

  // DB States
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('finance-users');
    return saved ? JSON.parse(saved) : MOCK_USERS;
  });

  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('finance-transactions');
    return saved ? JSON.parse(saved) : initialMockTransactions;
  });

  // Auth State
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('finance-current-user');
    return saved ? JSON.parse(saved) : null;
  });

  // Effects
  useEffect(() => {
    localStorage.setItem('finance-theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => localStorage.setItem('finance-users', JSON.stringify(users)), [users]);
  useEffect(() => localStorage.setItem('finance-transactions', JSON.stringify(transactions)), [transactions]);
  useEffect(() => localStorage.setItem('finance-current-user', JSON.stringify(currentUser)), [currentUser]);

  // Actions
  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  const loginUser = (email, password) => {
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      setCurrentUser(user);
      return true;
    }
    return false;
  };

  const registerUser = (name, email, password, role) => {
    if (users.find(u => u.email === email)) return false; // Email taken
    const newUser = { id: crypto.randomUUID(), name, email, password, role };
    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    return true;
  };

  const logout = () => setCurrentUser(null);

  const addTransaction = (transaction) => {
    // If admin is creating it, it might bind to a specific user via formData, else to currentUser
    setTransactions(prev => [{ ...transaction, id: crypto.randomUUID() }, ...prev]);
  };

  // Get localized data context
  const getVisibleTransactions = () => {
    if (!currentUser) return [];
    if (currentUser.role === 'admin') return transactions;
    return transactions.filter(t => t.userId === currentUser.id);
  };

  return (
    <FinanceContext.Provider value={{
      theme, toggleTheme,
      users,
      currentUser, loginUser, registerUser, logout,
      transactions: getVisibleTransactions(),
      addTransaction
    }}>
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => useContext(FinanceContext);
