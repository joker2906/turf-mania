import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/authContext';
import { useState } from 'react';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [hoveredCard, setHoveredCard] = useState(null);

  const stats = [
    { id: 1, icon: '📅', label: 'Upcoming Bookings', value: '0', color: '#1a5f7a' },
    { id: 2, icon: '⏰', label: 'Total Bookings', value: '0', color: '#f77f00' },
    { id: 3, icon: '🏆', label: 'Favorite Sport', value: '-', color: '#6c5ce7' },
    { id: 4, icon: '💰', label: 'Total Spent', value: '₹0', color: '#00AA55' },
  ];

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        {/* Welcome Header */}
        <div style={styles.header}>
          <div style={styles.welcomeSection}>
            <div style={styles.userAvatar}>
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div>
              <h2 style={styles.welcomeTitle}>
                Welcome back, {user?.name || 'User'}! 👋
              </h2>
              <p style={styles.welcomeSubtitle}>Here's your booking overview</p>
            </div>
          </div>
          <button onClick={() => navigate('/book-now')} style={styles.bookButton}>
            <span style={styles.bookButtonIcon}>⚡</span>
            Book Now
          </button>
        </div>

        {/* Stats Cards */}
        <div style={styles.statsGrid}>
          {stats.map((stat) => (
            <div
              key={stat.id}
              style={{
                ...styles.statCard,
                borderLeftColor: stat.color,
                transform: hoveredCard === stat.id ? 'translateY(-8px)' : 'translateY(0)',
                boxShadow: hoveredCard === stat.id 
                  ? `0 20px 40px rgba(0,0,0,0.15), 0 0 0 3px ${stat.color}20`
                  : '0 10px 30px rgba(0,0,0,0.08)',
              }}
              onMouseEnter={() => setHoveredCard(stat.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div style={{ ...styles.statIconContainer, backgroundColor: `${stat.color}15` }}>
                <div style={styles.statIcon}>{stat.icon}</div>
              </div>
              <div style={styles.statContent}>
                <h5 style={styles.statLabel}>{stat.label}</h5>
                <p style={{ ...styles.statValue, color: stat.color }}>{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Activity Summary */}
        <div style={styles.summarySection}>
          <div style={styles.summaryCard}>
            <h3 style={styles.summaryTitle}>
              <span style={styles.summaryIcon}>📊</span>
              Activity Summary
            </h3>
            <div style={styles.summaryGrid}>
              <div style={styles.summaryItem}>
                <div style={styles.summaryItemIcon}>🎯</div>
                <div>
                  <div style={styles.summaryItemValue}>0</div>
                  <div style={styles.summaryItemLabel}>Games Played</div>
                </div>
              </div>
              <div style={styles.summaryItem}>
                <div style={styles.summaryItemIcon}>⏱️</div>
                <div>
                  <div style={styles.summaryItemValue}>0h</div>
                  <div style={styles.summaryItemLabel}>Total Hours</div>
                </div>
              </div>
              <div style={styles.summaryItem}>
                <div style={styles.summaryItemIcon}>🌟</div>
                <div>
                  <div style={styles.summaryItemValue}>0</div>
                  <div style={styles.summaryItemLabel}>Achievement Points</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Bookings */}
        <div style={styles.bookingsCard}>
          <h5 style={styles.bookingsTitle}>
            <span style={styles.bookingsTitleIcon}>📋</span>
            Recent Bookings
          </h5>
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>🎾</div>
            <h3 style={styles.emptyTitle}>No bookings yet</h3>
            <p style={styles.emptyText}>
              Start by booking your first session and track all your activities here
            </p>
            <button onClick={() => navigate('/book-now')} style={styles.emptyButton}>
              <span style={styles.emptyButtonIcon}>🚀</span>
              Make Your First Booking
            </button>
          </div>
        </div>

        {/* Quick Actions */}
        <div style={styles.quickActions}>
          <h3 style={styles.quickActionsTitle}>Quick Actions</h3>
          <div style={styles.quickActionsGrid}>
            <button
              onClick={() => navigate('/book-now')}
              style={styles.quickActionCard}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              <div style={styles.quickActionIcon}>📅</div>
              <div style={styles.quickActionText}>Book a Slot</div>
            </button>
            <button
              onClick={() => alert('Feature coming soon!')}
              style={styles.quickActionCard}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              <div style={styles.quickActionIcon}>🔔</div>
              <div style={styles.quickActionText}>Notifications</div>
            </button>
            <button
              onClick={() => alert('Feature coming soon!')}
              style={styles.quickActionCard}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              <div style={styles.quickActionIcon}>⚙️</div>
              <div style={styles.quickActionText}>Settings</div>
            </button>
            <button
              onClick={() => alert('Feature coming soon!')}
              style={styles.quickActionCard}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              <div style={styles.quickActionIcon}>💬</div>
              <div style={styles.quickActionText}>Support</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
    padding: '2rem 1rem',
  },
  content: {
    maxWidth: '1280px',
    margin: '0 auto',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '3rem',
    flexWrap: 'wrap',
    gap: '1.5rem',
    padding: '2rem',
    backgroundColor: 'white',
    borderRadius: '24px',
    boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
  },
  welcomeSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem',
  },
  userAvatar: {
    width: '70px',
    height: '70px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #1a5f7a 0%, #57c5b6 100%)',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '2rem',
    fontWeight: 'bold',
    boxShadow: '0 8px 20px rgba(26, 95, 122, 0.3)',
  },
  welcomeTitle: {
    fontSize: '2.25rem',
    fontWeight: 'bold',
    marginBottom: '0.5rem',
    color: '#1e293b',
  },
  welcomeSubtitle: {
    color: '#64748b',
    fontSize: '1.1rem',
  },
  bookButton: {
    background: 'linear-gradient(135deg, #1a5f7a 0%, #57c5b6 100%)',
    color: 'white',
    borderRadius: '50px',
    padding: '1rem 2.5rem',
    border: 'none',
    cursor: 'pointer',
    fontSize: '1.125rem',
    fontWeight: '700',
    boxShadow: '0 8px 20px rgba(26, 95, 122, 0.3)',
    transition: 'all 0.3s ease',
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  bookButtonIcon: {
    fontSize: '1.5rem',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '1.5rem',
    marginBottom: '3rem',
  },
  statCard: {
    padding: '2rem',
    borderRadius: '20px',
    background: 'white',
    borderLeft: '5px solid',
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
  },
  statIconContainer: {
    width: '70px',
    height: '70px',
    borderRadius: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statIcon: {
    fontSize: '2.5rem',
  },
  statContent: {
    flex: 1,
  },
  statLabel: {
    fontSize: '0.95rem',
    color: '#64748b',
    marginBottom: '0.5rem',
    fontWeight: '600',
  },
  statValue: {
    fontSize: '2.25rem',
    fontWeight: 'bold',
    margin: 0,
  },
  summarySection: {
    marginBottom: '3rem',
  },
  summaryCard: {
    padding: '2rem',
    borderRadius: '24px',
    background: 'white',
    boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
  },
  summaryTitle: {
    fontSize: '1.75rem',
    fontWeight: 'bold',
    marginBottom: '2rem',
    color: '#1e293b',
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  summaryIcon: {
    fontSize: '2rem',
  },
  summaryGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '2rem',
  },
  summaryItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    padding: '1.5rem',
    borderRadius: '16px',
    backgroundColor: '#f8fafc',
  },
  summaryItemIcon: {
    fontSize: '2.5rem',
  },
  summaryItemValue: {
    fontSize: '2rem',
    fontWeight: 'bold',
    color: '#1e293b',
  },
  summaryItemLabel: {
    fontSize: '0.875rem',
    color: '#64748b',
    marginTop: '0.25rem',
  },
  bookingsCard: {
    padding: '2rem',
    borderRadius: '24px',
    background: 'white',
    boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
    marginBottom: '3rem',
  },
  bookingsTitle: {
    fontSize: '1.75rem',
    fontWeight: 'bold',
    marginBottom: '2rem',
    color: '#1e293b',
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  bookingsTitleIcon: {
    fontSize: '2rem',
  },
  emptyState: {
    textAlign: 'center',
    padding: '4rem 2rem',
  },
  emptyIcon: {
    fontSize: '5rem',
    marginBottom: '1.5rem',
  },
  emptyTitle: {
    fontSize: '1.75rem',
    fontWeight: 'bold',
    marginBottom: '1rem',
    color: '#1e293b',
  },
  emptyText: {
    fontSize: '1.125rem',
    color: '#64748b',
    marginBottom: '2rem',
    maxWidth: '500px',
    margin: '0 auto 2rem',
    lineHeight: '1.7',
  },
  emptyButton: {
    background: 'linear-gradient(135deg, #1a5f7a 0%, #57c5b6 100%)',
    color: 'white',
    borderRadius: '50px',
    padding: '1.25rem 3rem',
    border: 'none',
    cursor: 'pointer',
    fontSize: '1.125rem',
    fontWeight: '700',
    boxShadow: '0 8px 20px rgba(26, 95, 122, 0.3)',
    transition: 'all 0.3s ease',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  emptyButtonIcon: {
    fontSize: '1.5rem',
  },
  quickActions: {
    padding: '2rem',
    borderRadius: '24px',
    background: 'white',
    boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
  },
  quickActionsTitle: {
    fontSize: '1.75rem',
    fontWeight: 'bold',
    marginBottom: '2rem',
    color: '#1e293b',
  },
  quickActionsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
    gap: '1.5rem',
  },
  quickActionCard: {
    padding: '2rem 1.5rem',
    borderRadius: '16px',
    border: '2px solid #e2e8f0',
    backgroundColor: 'white',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    textAlign: 'center',
  },
  quickActionIcon: {
    fontSize: '3rem',
    marginBottom: '1rem',
  },
  quickActionText: {
    fontSize: '1rem',
    fontWeight: '600',
    color: '#475569',
  },
};

export default Dashboard;