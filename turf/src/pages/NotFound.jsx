import { useNavigate } from 'react-router-dom';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <div style={styles.iconContainer}>
          <span style={styles.icon}>🏟️</span>
        </div>
        <h1 style={styles.errorCode}>404</h1>
        <h2 style={styles.title}>Oops! Page Not Found</h2>
        <p style={styles.message}>
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div style={styles.buttonGroup}>
          <button
            onClick={() => navigate('/')}
            style={styles.homeButton}
          >
            <span style={styles.buttonIcon}>🏠</span>
            Go Home
          </button>
          <button
            onClick={() => navigate(-1)}
            style={styles.backButton}
          >
            <span style={styles.buttonIcon}>←</span>
            Go Back
          </button>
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
    background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
    padding: '2rem 1rem',
  },
  content: {
    textAlign: 'center',
    maxWidth: '600px',
  },
  iconContainer: {
    marginBottom: '2rem',
  },
  icon: {
    fontSize: '5rem',
    display: 'inline-block',
    animation: 'bounce 2s infinite',
  },
  errorCode: {
    fontSize: '8rem',
    fontWeight: 'bold',
    background: 'linear-gradient(135deg, #1a5f7a 0%, #57c5b6 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    marginBottom: '1rem',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: '1rem',
  },
  message: {
    fontSize: '1.25rem',
    color: '#64748b',
    marginBottom: '3rem',
    lineHeight: '1.7',
  },
  buttonGroup: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  homeButton: {
    background: 'linear-gradient(135deg, #1a5f7a 0%, #57c5b6 100%)',
    color: 'white',
    padding: '1rem 2.5rem',
    fontSize: '1.125rem',
    fontWeight: '700',
    borderRadius: '50px',
    border: 'none',
    cursor: 'pointer',
    boxShadow: '0 8px 20px rgba(26, 95, 122, 0.3)',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.75rem',
    transition: 'all 0.3s ease',
  },
  backButton: {
    backgroundColor: 'white',
    color: '#1a5f7a',
    padding: '1rem 2.5rem',
    fontSize: '1.125rem',
    fontWeight: '700',
    borderRadius: '50px',
    border: '2px solid #1a5f7a',
    cursor: 'pointer',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.75rem',
    transition: 'all 0.3s ease',
  },
  buttonIcon: {
    fontSize: '1.25rem',
  },
};

export default NotFound;