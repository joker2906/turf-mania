// Home.jsx - Place this in src/pages/Home.jsx

import { Link } from 'react-router-dom';
import { sportsData } from '../data/sportsdata';
import { useState } from 'react';

const Home = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  return (
    <div style={styles.pageContainer}>
      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={styles.heroOverlay}>
          <div style={styles.heroContent}>
            <h1 style={styles.heroTitle}>
              Welcome to Turf Mania
            </h1>
            <p style={styles.heroSubtitle}>
              Premium sports facilities at your fingertips
            </p>
            <p style={styles.heroDescription}>
              Experience world-class sports venues with state-of-the-art equipment and professional facilities
            </p>
            <Link to="/book-now" style={{ textDecoration: 'none' }}>
              <button style={styles.heroButton}>
                <span style={styles.heroButtonIcon}>⚡</span>
                Book Now
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={styles.featuresSection}>
        <div style={styles.container}>
          <div style={styles.featuresGrid}>
            <div style={styles.featureCard}>
              <div style={styles.featureIcon}>🏆</div>
              <h3 style={styles.featureTitle}>Premium Quality</h3>
              <p style={styles.featureText}>World-class facilities with professional equipment</p>
            </div>
            <div style={styles.featureCard}>
              <div style={styles.featureIcon}>⚡</div>
              <h3 style={styles.featureTitle}>Easy Booking</h3>
              <p style={styles.featureText}>Book your slots in just a few clicks</p>
            </div>
            <div style={styles.featureCard}>
              <div style={styles.featureIcon}>💰</div>
              <h3 style={styles.featureTitle}>Affordable Prices</h3>
              <p style={styles.featureText}>Best rates with flexible time slots</p>
            </div>
            <div style={styles.featureCard}>
              <div style={styles.featureIcon}>🕐</div>
              <h3 style={styles.featureTitle}>24/7 Support</h3>
              <p style={styles.featureText}>Round-the-clock customer assistance</p>
            </div>
          </div>
        </div>
      </section>

      {/* Sports Section */}
      <section style={styles.sportsSection}>
        <div style={styles.container}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>Our Premium Facilities</h2>
            <p style={styles.sectionSubtitle}>
              Choose from our world-class sports facilities designed for champions
            </p>
          </div>

          <div style={styles.sportsGrid}>
            {sportsData.map((sport) => (
              <div
                key={sport.id}
                style={{
                  ...styles.sportCard,
                  transform: hoveredCard === sport.id ? 'translateY(-15px) scale(1.02)' : 'translateY(0) scale(1)',
                  boxShadow: hoveredCard === sport.id 
                    ? `0 25px 50px rgba(0,0,0,0.2), 0 0 0 3px ${sport.primaryColor}30`
                    : '0 10px 30px rgba(0,0,0,0.1)',
                }}
                onMouseEnter={() => setHoveredCard(sport.id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div
                  style={{
                    ...styles.sportImage,
                    backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.5)), url(${sport.image})`,
                  }}
                >
                  <div style={styles.sportBadge}>
                    <span style={styles.sportIcon}>{sport.icon}</span>
                  </div>
                </div>
                <div style={styles.sportContent}>
                  <h3 style={{ ...styles.sportTitle, color: sport.primaryColor }}>
                    {sport.name}
                  </h3>
                  <p style={styles.sportDescription}>
                    {sport.description}
                  </p>
                  <Link to={`/book-now?sport=${sport.name}`} style={{ textDecoration: 'none' }}>
                    <button
                      style={{
                        ...styles.sportButton,
                        borderColor: sport.primaryColor,
                        color: hoveredCard === sport.id ? 'white' : sport.primaryColor,
                        backgroundColor: hoveredCard === sport.id ? sport.primaryColor : 'transparent',
                      }}
                    >
                      Book {sport.name} →
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={styles.ctaSection}>
        <div style={styles.container}>
          <div style={styles.ctaContent}>
            <h2 style={styles.ctaTitle}>Ready to Play?</h2>
            <p style={styles.ctaText}>
              Join thousands of athletes who trust Turf Mania for their sports needs
            </p>
            <Link to="/book-now" style={{ textDecoration: 'none' }}>
              <button style={styles.ctaButton}>
                Start Booking Now
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

const styles = {
  pageContainer: {
    minHeight: '100vh',
    backgroundColor: '#f8fafc',
  },
  hero: {
    background: 'linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.6)), url(https://images.unsplash.com/photo-1574629810360-7efbbe1954a3?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80)',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed',
    position: 'relative',
    overflow: 'hidden',
  },
  heroOverlay: {
    backgroundColor: 'rgba(26, 95, 122, 0.15)',
    backdropFilter: 'blur(2px)',
  },
  heroContent: {
    maxWidth: '1280px',
    margin: '0 auto',
    padding: '140px 20px',
    textAlign: 'center',
    color: 'white',
  },
  heroTitle: {
    fontSize: '4rem',
    fontWeight: 'bold',
    marginBottom: '1.5rem',
    textShadow: '3px 3px 6px rgba(0,0,0,0.3)',
    lineHeight: '1.2',
  },
  heroSubtitle: {
    fontSize: '1.75rem',
    marginBottom: '1rem',
    opacity: 0.95,
    textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
    fontWeight: '500',
  },
  heroDescription: {
    fontSize: '1.2rem',
    marginBottom: '2.5rem',
    opacity: 0.9,
    maxWidth: '700px',
    margin: '0 auto 2.5rem',
    textShadow: '1px 1px 3px rgba(0,0,0,0.3)',
  },
  heroButton: {
    backgroundColor: 'white',
    color: '#1a5f7a',
    padding: '1.25rem 3.5rem',
    fontSize: '1.25rem',
    fontWeight: '700',
    borderRadius: '50px',
    boxShadow: '0 8px 25px rgba(0,0,0,0.3)',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  heroButtonIcon: {
    fontSize: '1.5rem',
  },
  featuresSection: {
    padding: '80px 20px',
    backgroundColor: 'white',
  },
  container: {
    maxWidth: '1280px',
    margin: '0 auto',
  },
  featuresGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '2rem',
  },
  featureCard: {
    textAlign: 'center',
    padding: '2rem',
    borderRadius: '20px',
    backgroundColor: '#f8fafc',
    transition: 'all 0.3s ease',
  },
  featureIcon: {
    fontSize: '3.5rem',
    marginBottom: '1rem',
  },
  featureTitle: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    marginBottom: '0.75rem',
    color: '#1a5f7a',
  },
  featureText: {
    color: '#64748b',
    fontSize: '1rem',
    lineHeight: '1.6',
  },
  sportsSection: {
    padding: '80px 20px',
    backgroundColor: '#f8fafc',
  },
  sectionHeader: {
    textAlign: 'center',
    marginBottom: '4rem',
  },
  sectionTitle: {
    fontSize: '3rem',
    fontWeight: 'bold',
    marginBottom: '1rem',
    color: '#1e293b',
  },
  sectionSubtitle: {
    fontSize: '1.25rem',
    color: '#64748b',
    maxWidth: '700px',
    margin: '0 auto',
  },
  sportsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
    gap: '2.5rem',
  },
  sportCard: {
    borderRadius: '24px',
    overflow: 'hidden',
    backgroundColor: 'white',
    transition: 'all 0.4s ease',
    cursor: 'pointer',
  },
  sportImage: {
    height: '260px',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    position: 'relative',
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'flex-start',
    padding: '1.5rem',
  },
  sportBadge: {
    backgroundColor: 'white',
    width: '70px',
    height: '70px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
  },
  sportIcon: {
    fontSize: '2.5rem',
  },
  sportContent: {
    padding: '2rem',
    textAlign: 'center',
  },
  sportTitle: {
    fontSize: '2rem',
    fontWeight: 'bold',
    marginBottom: '1rem',
  },
  sportDescription: {
    color: '#64748b',
    marginBottom: '1.75rem',
    lineHeight: '1.7',
    fontSize: '1rem',
  },
  sportButton: {
    border: '2px solid',
    borderRadius: '50px',
    padding: '0.875rem 2.5rem',
    fontWeight: '700',
    fontSize: '1rem',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    backgroundColor: 'transparent',
  },
  ctaSection: {
    padding: '100px 20px',
    background: 'linear-gradient(135deg, #1a5f7a 0%, #159895 50%, #57c5b6 100%)',
    color: 'white',
  },
  ctaContent: {
    textAlign: 'center',
  },
  ctaTitle: {
    fontSize: '3rem',
    fontWeight: 'bold',
    marginBottom: '1rem',
  },
  ctaText: {
    fontSize: '1.375rem',
    marginBottom: '2.5rem',
    opacity: 0.95,
  },
  ctaButton: {
    backgroundColor: 'white',
    color: '#1a5f7a',
    padding: '1.25rem 3rem',
    fontSize: '1.25rem',
    fontWeight: '700',
    borderRadius: '50px',
    border: 'none',
    cursor: 'pointer',
    boxShadow: '0 8px 25px rgba(0,0,0,0.2)',
    transition: 'all 0.3s ease',
  },
};

export default Home;