import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useFinance } from '../context/FinanceContext';
import { Wallet, Eye, EyeOff, Sun, Moon } from 'lucide-react';
import styles from './AuthLayout.module.css';

const Login = () => {
  const { loginUser, theme, toggleTheme } = useFinance();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = loginUser(email, password);
    if (!success) setError('Invalid email or password. Feel free to use user@ui.com / password');
  };

  return (
    <div className={styles.authContainer}>
      <div className={styles.leftPanel}>
        <div className={styles.authFormWrapper}>
          <div className={styles.logo} style={{ justifyContent: 'space-between', width: '100%' }}>
            <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
              <Wallet size={28} /> FinDash
            </div>
            <button type="button" onClick={toggleTheme} style={{background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', borderRadius: '50%', padding: '0.6rem', color: 'var(--text-primary)', cursor: 'pointer', display: 'flex', transition: 'all 0.2s'}}>
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
          </div>
          <div className={styles.formHeader}>
            <h1>Sign in</h1>
            <p>Enter your credentials to access your portal</p>
          </div>
          
          <form onSubmit={handleSubmit} className={styles.form}>
            {error && <div className={styles.errorMsg}>{error}</div>}
            
            <div className={styles.formGroup}>
              <label>Email Address</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} required className="premium-input" placeholder="user@ui.com" />
            </div>

            <div className={styles.formGroup}>
              <label>Password</label>
              <div style={{ position: 'relative' }}>
                <input type={showPassword ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} required className="premium-input" placeholder="••••••••" style={{ paddingRight: '2.5rem', width: '100%', boxSizing: 'border-box' }} />
                <button type="button" onClick={() => setShowPassword(!showPassword)} style={{position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'transparent', color: 'var(--text-secondary)', padding: '0', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            
            <button type="submit" className="premium-btn" style={{marginTop: '1rem'}}>
              Continue to Dashboard &rarr;
            </button>
          </form>

          <div style={{ marginTop: '2rem', padding: '1rem', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', borderRadius: 'var(--radius-md)', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            <p style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Demo Accounts Setup:</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span><strong>Admin:</strong> admin@ui.com</span>
              <span style={{fontFamily: 'monospace'}}>admin</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span><strong>User:</strong> user@ui.com</span>
              <span style={{fontFamily: 'monospace'}}>password</span>
            </div>
          </div>

          <div className={styles.switchLink}>
            Don't have an account? <Link to="/signup">Register now</Link>
          </div>
        </div>
      </div>
      
      <div className={styles.rightPanel}>
        <div className={styles.graphic}>
          <div className={styles.graphicCircle}></div>
          <div className={styles.graphicCircle2}></div>
          <h2 style={{position: 'relative', zIndex: 10, fontSize: '2.5rem', mixBlendMode: 'overlay', textAlign: 'center', padding: '2rem'}}>Master<br/>Your Capital</h2>
        </div>
      </div>
    </div>
  );
};
export default Login;
