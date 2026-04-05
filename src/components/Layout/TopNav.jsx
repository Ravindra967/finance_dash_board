import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFinance } from '../../context/FinanceContext';
import { Sun, Moon, Bell, LogOut, ChevronLeft } from 'lucide-react';
import styles from './TopNav.module.css';

const TopNav = () => {
  const { currentUser, theme, toggleTheme, logout } = useFinance();
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);
  const [activeView, setActiveView] = useState('main');

  const toggleDropdown = () => {
    setShowDropdown(!showDropdown);
    if (!showDropdown) setActiveView('main');
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <header className={styles.topNav}>
      <div className={styles.greeting}>
        <h2>{getGreeting()}, {currentUser?.name?.split(' ')[0]}</h2>
        <p className={styles.subtitle}>Here is your financial overview.</p>
      </div>
      
      <div className={styles.controls}>
        <div style={{
          padding: '0.4rem 0.8rem', 
          background: 'var(--brand-primary)', 
          color: 'white', 
          borderRadius: '20px', 
          fontSize: '0.8rem', 
          fontWeight: 600,
          textTransform: 'uppercase'
        }}>
          {currentUser?.role || 'User'}
        </div>
        
        <div style={{display: 'flex', alignItems: 'center', gap: '1.25rem'}}>
          <button className={styles.iconButton} onClick={toggleTheme} aria-label="Toggle Theme">
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          
          <div style={{position: 'relative'}}>
            <div className={styles.avatar} onClick={toggleDropdown} style={{cursor: 'pointer', transition: 'transform 0.2s'}} onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'} onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}>
            <img src={`https://ui-avatars.com/api/?name=${currentUser?.name}&background=6366f1&color=fff`} alt="User Profile" />
          </div>
          
          {showDropdown && (
            <div className="bento-card fade-in" style={{
              position: 'absolute', 
              top: '110%', 
              right: '0', 
              width: '240px', 
              padding: '1.25rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
              zIndex: 100,
              boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
            }}>
              {activeView === 'main' ? (
                <>
                  <div>
                    <p style={{fontWeight: '700', margin: '0', fontSize: '1.05rem', color: 'var(--text-primary)'}}>{currentUser?.name}</p>
                    <p style={{margin: '0', fontSize: '0.85rem', color: 'var(--text-secondary)'}}>{currentUser?.email}</p>
                  </div>
                  <div style={{height: '1px', background: 'var(--glass-border)', margin: '0 -1.25rem'}}></div>
                  
                  <button 
                    onClick={() => setActiveView('notifications')}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '0.75rem', 
                      background: 'transparent', color: 'var(--text-primary)', 
                      border: 'none', padding: '0.25rem 0', 
                      fontWeight: 500, width: '100%',
                      cursor: 'pointer', transition: 'color 0.2s'
                    }}
                    onMouseOver={e => e.currentTarget.style.color = 'var(--accent-primary)'}
                    onMouseOut={e => e.currentTarget.style.color = 'var(--text-primary)'}
                  >
                    <Bell size={18} style={{color: 'currentColor'}} /> 
                    <span style={{flex: 1, textAlign: 'left'}}>Notifications</span>
                    <span style={{background: 'var(--brand-primary)', color: 'white', fontSize: '0.75rem', padding: '0.1rem 0.5rem', borderRadius: '1rem', fontWeight: 600}}>
                      2 New
                    </span>
                  </button>

                  <button 
                    onClick={logout} 
                    style={{
                      display: 'flex', alignItems: 'center', gap: '0.5rem', 
                      background: 'var(--expense-glow)', color: 'var(--expense)', 
                      border: '1px solid rgba(251, 113, 133, 0.2)', padding: '0.6rem 1rem', 
                      borderRadius: 'var(--radius-md)', fontWeight: 600, width: '100%',
                      justifyContent: 'center', transition: 'all 0.2s', cursor: 'pointer'
                    }}
                  >
                    <LogOut size={16} /> Secure Sign Out
                  </button>
                </>
              ) : (
                <>
                  <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                    <button 
                      onClick={() => setActiveView('main')} 
                      style={{background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', padding: '0', display: 'flex'}}
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <span style={{fontWeight: 600, color: 'var(--text-primary)'}}>Notifications</span>
                  </div>
                  <div style={{height: '1px', background: 'var(--glass-border)', margin: '0 -1.25rem'}}></div>
                  
                  <div style={{display: 'flex', flexDirection: 'column', gap: '0.75rem'}}>
                    <div style={{padding: '0.85rem', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--glass-border)'}}>
                      <p style={{margin: '0 0 0.25rem 0', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)'}}>Security Alert 🔒</p>
                      <p style={{margin: '0', fontSize: '0.75rem', color: 'var(--text-secondary)'}}>New sign-in detected on Chrome (Mac).</p>
                    </div>
                    <div style={{padding: '0.85rem', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--glass-border)'}}>
                      <p style={{margin: '0 0 0.25rem 0', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)'}}>Monthly Report 📊</p>
                      <p style={{margin: '0', fontSize: '0.75rem', color: 'var(--text-secondary)'}}>Your March spending summary is ready.</p>
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => { setShowDropdown(false); navigate('/notifications'); }}
                    style={{
                      background: 'transparent',
                      color: 'var(--accent-primary)',
                      border: 'none',
                      fontWeight: 600,
                      marginTop: '0.5rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer'
                    }}
                  >
                    View all notifications &rarr;
                  </button>
                </>
              )}
            </div>
          )}
        </div>
        </div>
      </div>
    </header>
  );
};

export default TopNav;
