import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ArrowRightLeft, PieChart, Wallet } from 'lucide-react';
import styles from './Sidebar.module.css';

const Sidebar = () => {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <Wallet className={styles.logoIcon} size={24} />
        <span>FinDash</span>
      </div>
      
      <div className={styles.navtitle}>Menu</div>
      <nav className={styles.navLinks}>
        <NavLink 
          to="/dashboard" 
          className={({ isActive }) => `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
        >
          <LayoutDashboard size={20} />
          <span>Overview</span>
        </NavLink>
        <NavLink 
          to="/transactions" 
          className={({ isActive }) => `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
        >
          <ArrowRightLeft size={20} />
          <span>Transactions</span>
        </NavLink>
        <NavLink 
          to="/insights" 
          className={({ isActive }) => `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
        >
          <PieChart size={20} />
          <span>Insights</span>
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;
