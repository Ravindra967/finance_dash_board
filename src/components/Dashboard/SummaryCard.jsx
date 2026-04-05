import React from 'react';
import styles from './SummaryCard.module.css';

const SummaryCard = ({ title, amount, icon, color = 'var(--accent-primary)', bg = 'rgba(255,255,255,0.05)' }) => {
  return (
    <div className={`${styles.card} bento-card`}>
      <div className={styles.header}>
        <span className={styles.title}>{title}</span>
        <div className={styles.iconWrapper} style={{ backgroundColor: bg, color: color }}>
          {icon}
        </div>
      </div>
      <div className={styles.amount}>{amount}</div>
    </div>
  );
};

export default SummaryCard;
