import React from 'react';
import styles from './Notifications.module.css';
import { ShieldAlert, FileText, CheckCircle, ArrowRight } from 'lucide-react';

const mockNotifications = [
  { id: 1, title: 'Security Alert', message: 'New sign-in detected on Chrome (Mac).', time: '10 mins ago', icon: <ShieldAlert size={20} color="var(--expense)" />, type: 'alert' },
  { id: 2, title: 'Monthly Report', message: 'Your March spending summary is ready to view.', time: '2 hours ago', icon: <FileText size={20} color="var(--accent-primary)" />, type: 'info' },
  { id: 3, title: 'System Update', message: 'FinDash v2.0 UI components have been successfully deployed globally.', time: '1 day ago', icon: <CheckCircle size={20} color="var(--income)" />, type: 'success' },
];

const Notifications = () => {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerText}>
          <h1>Notifications Hub</h1>
          <p>Review all your alerts, messages, and system updates securely.</p>
        </div>
      </header>
      
      <div className="bento-card fade-in" style={{padding: '0'}}>
        {mockNotifications.map((notif, index) => (
          <div key={notif.id} className={styles.notifRow} style={{ borderBottom: index < mockNotifications.length - 1 ? '1px solid var(--glass-border)' : 'none' }}>
            <div className={styles.iconBox}>
              {notif.icon}
            </div>
            <div className={styles.contentBox}>
              <div className={styles.notifHeader}>
                <h3 style={{margin: 0, fontSize: '1.05rem', color: 'var(--text-primary)'}}>{notif.title}</h3>
                <span style={{fontSize: '0.85rem', color: 'var(--text-secondary)'}}>{notif.time}</span>
              </div>
              <p style={{margin: '0.5rem 0 0 0', color: 'var(--text-secondary)', lineHeight: '1.5'}}>{notif.message}</p>
            </div>
            <button className={styles.actionBtn}>
              <ArrowRight size={18} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Notifications;
