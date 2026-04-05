import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useFinance } from '../context/FinanceContext';
import { Wallet, Eye, EyeOff, Sun, Moon } from 'lucide-react';
import styles from './AuthLayout.module.css';

const Signup = () => {
  const { registerUser, theme, toggleTheme } = useFinance();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('viewer');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = registerUser(name, email, password, role);
    if (!success) {
      setError('An account with this email already exists.');
    } else {
      navigate('/dashboard');
    }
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
            <h1>Create Account</h1>
            <p>Setup your portfolio environment today</p>
          </div>
          
          <form onSubmit={handleSubmit} className={styles.form}>
            {error && <div className={styles.errorMsg}>{error}</div>}
            
            <div className={styles.formGroup}>
              <label>Full Name</label>
              <input type="text" value={name} onChange={e => setName(e.target.value)} required className="premium-input" placeholder="Sarah Jenkins" />
            </div>

            <div className={styles.formGroup}>
              <label>Email Address</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} required className="premium-input" placeholder="sarah@corp.com" />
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

            <div className={styles.formGroup}>
              <label>Account Role Context</label>
              <select value={role} onChange={e => setRole(e.target.value)} className="premium-input" style={{cursor: 'pointer'}}>
                <option value="viewer">Standard User (Private Data)</option>
                <option value="admin">Admin (Global Data Access)</option>
              </select>
            </div>
            
            <button type="submit" className="premium-btn" style={{marginTop: '1rem'}}>
              Launch Dashboard &rarr;
            </button>
          </form>

          <div className={styles.switchLink}>
            Already have an account? <Link to="/login">Sign in</Link>
          </div>
        </div>
      </div>
      
      <div className={styles.rightPanel}>
        <div className={styles.graphic}>
          <div className={styles.graphicCircle}></div>
          <div className={styles.graphicCircle2} style={{background: 'linear-gradient(120deg, var(--income), transparent)'}}></div>
          <h2 style={{position: 'relative', zIndex: 10, fontSize: '2.5rem', mixBlendMode: 'overlay', textAlign: 'center', padding: '2rem'}}>Unlock<br/>Financial Clarity</h2>
        </div>
      </div>
    </div>
  );
};
export default Signup;
