import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/authContext';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [focusedField, setFocusedField] = useState(null);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      alert('⚠️ Please fill in all fields');
      return;
    }

    const userData = {
      email: formData.email,
      name: formData.email.split('@')[0],
    };

    login(userData);

    alert('✅ Welcome back! You have successfully logged in.');

    const from = location.state?.from || '/dashboard';
    navigate(from, { replace: true });
  };

  return (
    <div style={styles.container}>
      <div style={styles.formWrapper}>
        <div style={styles.card}>
          <div style={styles.iconContainer}>
            <div style={styles.icon}>🏟️</div>
          </div>
          
          <div style={styles.header}>
            <h2 style={styles.title}>Welcome Back</h2>
            <p style={styles.subtitle}>Login to continue booking your favorite sports</p>
          </div>

          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.inputGroup}>
              <label htmlFor="email" style={styles.label}>
                <span style={styles.labelIcon}>📧</span>
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                onFocus={() => setFocusedField('email')}
                onBlur={() => setFocusedField(null)}
                placeholder="you@example.com"
                required
                style={{
                  ...styles.input,
                  borderColor: focusedField === 'email' ? '#1a5f7a' : '#e2e8f0',
                  boxShadow: focusedField === 'email' ? '0 0 0 3px rgba(26, 95, 122, 0.1)' : 'none',
                }}
              />
            </div>

            <div style={styles.inputGroup}>
              <label htmlFor="password" style={styles.label}>
                <span style={styles.labelIcon}>🔒</span>
                Password
              </label>
              <input
                id="password"
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                onFocus={() => setFocusedField('password')}
                onBlur={() => setFocusedField(null)}
                placeholder="••••••••"
                required
                style={{
                  ...styles.input,
                  borderColor: focusedField === 'password' ? '#1a5f7a' : '#e2e8f0',
                  boxShadow: focusedField === 'password' ? '0 0 0 3px rgba(26, 95, 122, 0.1)' : 'none',
                }}
              />
            </div>

            <button type="submit" style={styles.submitBtn}>
              <span style={styles.submitBtnIcon}>🚀</span>
              Login to Continue
            </button>
          </form>

          <div style={styles.divider}>
            <span style={styles.dividerLine}></span>
            <span style={styles.dividerText}>OR</span>
            <span style={styles.dividerLine}></span>
          </div>

          <div style={styles.footer}>
            <p style={styles.footerText}>
              Don't have an account?{' '}
              <Link to="/signup" style={styles.footerLink}>
                Create one now →
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #1a5f7a 0%, #159895 50%, #57c5b6 100%)',
    padding: '2rem 1rem',
    position: 'relative',
    overflow: 'hidden',
  },
  formWrapper: {
    position: 'relative',
    zIndex: 1,
  },
  card: {
    maxWidth: '480px',
    width: '100%',
    padding: '3rem',
    borderRadius: '24px',
    backgroundColor: 'white',
    boxShadow: '0 25px 50px rgba(0,0,0,0.2)',
  },
  iconContainer: {
    textAlign: 'center',
    marginBottom: '1.5rem',
  },
  icon: {
    fontSize: '4rem',
    display: 'inline-block',
    animation: 'bounce 2s infinite',
  },
  header: {
    textAlign: 'center',
    marginBottom: '2.5rem',
  },
  title: {
    fontSize: '2.25rem',
    fontWeight: 'bold',
    marginBottom: '0.75rem',
    color: '#1e293b',
  },
  subtitle: {
    color: '#64748b',
    fontSize: '1rem',
    lineHeight: '1.6',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.75rem',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
  },
  label: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    marginBottom: '0.75rem',
    fontWeight: '600',
    color: '#1e293b',
    fontSize: '1rem',
  },
  labelIcon: {
    fontSize: '1.25rem',
  },
  input: {
    padding: '1rem 1.25rem',
    border: '2px solid',
    borderRadius: '12px',
    width: '100%',
    fontSize: '1rem',
    transition: 'all 0.3s ease',
    backgroundColor: '#f8fafc',
  },
  submitBtn: {
    width: '100%',
    background: 'linear-gradient(135deg, #1a5f7a 0%, #159895 100%)',
    color: 'white',
    fontWeight: '700',
    fontSize: '1.125rem',
    padding: '1.25rem',
    border: 'none',
    borderRadius: '12px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 8px 20px rgba(26, 95, 122, 0.3)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.75rem',
    marginTop: '0.5rem',
  },
  submitBtnIcon: {
    fontSize: '1.5rem',
  },
  divider: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    margin: '2rem 0',
  },
  dividerLine: {
    flex: 1,
    height: '1px',
    backgroundColor: '#e2e8f0',
  },
  dividerText: {
    color: '#94a3b8',
    fontWeight: '600',
    fontSize: '0.875rem',
  },
  footer: {
    textAlign: 'center',
  },
  footerText: {
    color: '#64748b',
    fontSize: '1rem',
  },
  footerLink: {
    color: '#1a5f7a',
    fontWeight: '700',
    textDecoration: 'none',
    transition: 'all 0.3s ease',
  },
};

export default Login;