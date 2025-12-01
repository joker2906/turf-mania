import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { sportsData, timeSlots } from '../data/sportsdata';
import { useAuth } from '../context/authContext';

const BookNow = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedSport, setSelectedSport] = useState('Cricket');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlots, setSelectedSlots] = useState([]);
  const [currentSport, setCurrentSport] = useState(sportsData[0]);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const [hoveredSlot, setHoveredSlot] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const sport = params.get('sport') || 'Cricket';
    setSelectedSport(sport);

    const today = new Date().toISOString().split('T')[0];
    setSelectedDate(today);

    const sportData = sportsData.find((s) => s.name === sport) || sportsData[0];
    setCurrentSport(sportData);
  }, [location.search]);

  const handleSportChange = (sport) => {
    setSelectedSport(sport);
    const sportData = sportsData.find((s) => s.name === sport) || sportsData[0];
    setCurrentSport(sportData);
    setSelectedSlots([]);
  };

  const toggleTimeSlot = (slot) => {
    setSelectedSlots((prev) =>
      prev.includes(slot) ? prev.filter((s) => s !== slot) : [...prev, slot]
    );
  };

  const confirmBooking = () => {
    if (selectedSlots.length === 0) {
      alert('⚠️ Please select at least one time slot');
      return;
    }

    const totalAmount = selectedSlots.length * currentSport.pricePerHour;

    const options = {
      key: 'rzp_test_RemvVoxNmSdEWl',
      amount: totalAmount * 100, // Razorpay expects amount in paisa
      currency: 'INR',
      name: 'Turf Mania',
      description: `Booking for ${selectedSport} on ${selectedDate}`,
      handler: function (response) {
        alert(`✅ Payment Successful!\n\nPayment ID: ${response.razorpay_payment_id}\n\nBooking Confirmed!\n\nSport: ${selectedSport}\nDate: ${selectedDate}\nTime Slots: ${selectedSlots.join(', ')}\n\nThank you for booking with Turf Mania!`);
        setSelectedSlots([]);
        navigate('/dashboard');
      },
      prefill: {
        name: '',
        email: '',
        contact: '',
      },
      theme: {
        color: currentSport.primaryColor,
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  const handleSubmit = () => {
    if (!isAuthenticated) {
      setShowLoginPrompt(true);
      return;
    }
    confirmBooking();
  };

  return (
    <div style={{
      ...styles.pageContainer,
      background: `linear-gradient(135deg, ${currentSport.primaryColor}10 0%, ${currentSport.secondaryColor}10 100%)`,
    }}>
      <div style={styles.container}>
        {/* Login Prompt Modal */}
        {showLoginPrompt && (
          <div style={styles.modalOverlay} onClick={() => setShowLoginPrompt(false)}>
            <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
              <div style={styles.modalIcon}>🔐</div>
              <h3 style={styles.modalTitle}>Login Required</h3>
              <p style={styles.modalText}>
                You need to be logged in to complete your booking. Please login or create an account to continue.
              </p>
              <div style={styles.modalButtons}>
                <button onClick={() => setShowLoginPrompt(false)} style={styles.modalCancelBtn}>
                  Cancel
                </button>
                <button
                  onClick={() => navigate('/login', { state: { from: location.pathname } })}
                  style={{
                    ...styles.modalConfirmBtn,
                    backgroundColor: currentSport.primaryColor,
                  }}
                >
                  Go to Login
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Header */}
        <div style={styles.header}>
          <h1 style={styles.pageTitle}>Book Your Turf</h1>
          <p style={styles.pageSubtitle}>
            Select your preferred time slots for {selectedSport}
          </p>
        </div>

        {/* Sport Selector */}
        <div style={styles.sportSelectorContainer}>
          <h3 style={styles.sectionLabel}>Choose Your Sport</h3>
          <div style={styles.sportSelector}>
            {sportsData.map((sport) => (
              <button
                key={sport.id}
                onClick={() => handleSportChange(sport.name)}
                style={{
                  ...styles.sportBtn,
                  backgroundColor: selectedSport === sport.name ? sport.primaryColor : 'white',
                  color: selectedSport === sport.name ? 'white' : sport.primaryColor,
                  borderColor: sport.primaryColor,
                  boxShadow: selectedSport === sport.name 
                    ? `0 6px 20px ${sport.primaryColor}40`
                    : '0 2px 8px rgba(0,0,0,0.1)',
                }}
              >
                <span style={styles.sportBtnIcon}>{sport.icon}</span>
                {sport.name}
              </button>
            ))}
          </div>
        </div>

        <div style={styles.mainGrid}>
          {/* Sport Details Card */}
          <div style={styles.sportCard}>
            <div
              style={{
                ...styles.sportCardImage,
                backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.2), rgba(0,0,0,0.5)), url(${currentSport.image})`,
              }}
            >
              <div style={styles.sportCardBadge}>
                <span style={styles.sportCardIcon}>{currentSport.icon}</span>
              </div>
            </div>
            <div style={styles.sportCardContent}>
              <h3 style={{ ...styles.sportCardTitle, color: currentSport.primaryColor }}>
                {currentSport.name}
              </h3>
              <p style={styles.sportCardDescription}>{currentSport.description}</p>
              
              <div style={styles.datePickerContainer}>
                <label style={styles.dateLabel}>
                  <span style={styles.dateLabelIcon}>📅</span>
                  Select Date
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  style={{
                    ...styles.dateInput,
                    borderColor: currentSport.primaryColor,
                    backgroundColor: `${currentSport.primaryColor}08`,
                  }}
                />
              </div>
            </div>
          </div>

          {/* Time Slots Card */}
          <div style={styles.slotsCard}>
            <div style={styles.slotsHeader}>
              <h4 style={styles.slotsTitle}>
                <span style={styles.slotsTitleIcon}>⏰</span>
                Available Time Slots
              </h4>
              <div style={styles.selectedCount}>
                {selectedSlots.length} Selected
              </div>
            </div>
            
            <div style={styles.slotsGrid}>
              {timeSlots.map((slot) => {
                const isSelected = selectedSlots.includes(slot.time);
                const isHovered = hoveredSlot === slot.id;
                
                return (
                  <button
                    key={slot.id}
                    onClick={() => toggleTimeSlot(slot.time)}
                    onMouseEnter={() => setHoveredSlot(slot.id)}
                    onMouseLeave={() => setHoveredSlot(null)}
                    style={{
                      ...styles.slotBtn,
                      backgroundColor: isSelected ? currentSport.primaryColor : 'white',
                      color: isSelected ? 'white' : '#475569',
                      borderColor: isSelected ? currentSport.primaryColor : (isHovered ? currentSport.primaryColor : '#e2e8f0'),
                      transform: isSelected || isHovered ? 'translateY(-3px)' : 'translateY(0)',
                      boxShadow: isSelected 
                        ? `0 8px 20px ${currentSport.primaryColor}40`
                        : (isHovered ? `0 6px 16px ${currentSport.primaryColor}20` : '0 2px 8px rgba(0,0,0,0.05)'),
                    }}
                  >
                    {slot.time}
                  </button>
                );
              })}
            </div>
            
            <div style={styles.totalAmount}>
              <p style={styles.totalText}>
                Total Amount: ₹{selectedSlots.length * currentSport.pricePerHour}
              </p>
            </div>
            <button
              onClick={handleSubmit}
              style={{
                ...styles.bookBtn,
                backgroundColor: currentSport.primaryColor,
              }}
              disabled={selectedSlots.length === 0}
            >
              <span style={styles.bookBtnIcon}>💳</span>
              Pay & Book Selected Slots ({selectedSlots.length})
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  pageContainer: {
    minHeight: '100vh',
    padding: '3rem 1rem',
  },
  container: {
    maxWidth: '1280px',
    margin: '0 auto',
  },
  header: {
    textAlign: 'center',
    marginBottom: '3rem',
  },
  pageTitle: {
    fontSize: '3rem',
    fontWeight: 'bold',
    marginBottom: '1rem',
    color: '#1e293b',
  },
  pageSubtitle: {
    fontSize: '1.25rem',
    color: '#64748b',
  },
  sportSelectorContainer: {
    marginBottom: '3rem',
  },
  sectionLabel: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    marginBottom: '1.5rem',
    color: '#1e293b',
    textAlign: 'center',
  },
  sportSelector: {
    display: 'flex',
    gap: '1rem',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  sportBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    border: '2px solid',
    borderRadius: '50px',
    padding: '0.75rem 1.75rem',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  sportBtnIcon: {
    fontSize: '1.5rem',
  },
  mainGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
    gap: '2rem',
  },
  sportCard: {
    borderRadius: '24px',
    overflow: 'hidden',
    backgroundColor: 'white',
    boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
  },
  sportCardImage: {
    height: '250px',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'flex-start',
    padding: '1.5rem',
  },
  sportCardBadge: {
    backgroundColor: 'white',
    width: '70px',
    height: '70px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
  },
  sportCardIcon: {
    fontSize: '2.5rem',
  },
  sportCardContent: {
    padding: '2rem',
  },
  sportCardTitle: {
    fontSize: '2rem',
    fontWeight: 'bold',
    marginBottom: '1rem',
  },
  sportCardDescription: {
    color: '#64748b',
    marginBottom: '2rem',
    lineHeight: '1.7',
  },
  datePickerContainer: {
    marginTop: '1.5rem',
  },
  dateLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontWeight: '600',
    marginBottom: '0.75rem',
    color: '#1e293b',
    fontSize: '1.1rem',
  },
  dateLabelIcon: {
    fontSize: '1.25rem',
  },
  dateInput: {
    width: '100%',
    padding: '1rem',
    borderRadius: '12px',
    border: '2px solid',
    fontSize: '1rem',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  slotsCard: {
    padding: '2rem',
    borderRadius: '24px',
    backgroundColor: 'white',
    boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
  },
  slotsHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem',
    flexWrap: 'wrap',
    gap: '1rem',
  },
  slotsTitle: {
    fontSize: '1.75rem',
    fontWeight: 'bold',
    color: '#1e293b',
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  slotsTitleIcon: {
    fontSize: '1.75rem',
  },
  selectedCount: {
    backgroundColor: '#f1f5f9',
    color: '#475569',
    padding: '0.5rem 1.25rem',
    borderRadius: '50px',
    fontWeight: '600',
    fontSize: '0.95rem',
  },
  slotsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))',
    gap: '1rem',
    marginBottom: '2rem',
  },
  slotBtn: {
    padding: '1rem',
    border: '2px solid',
    borderRadius: '12px',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '0.95rem',
    transition: 'all 0.3s ease',
  },
  bookBtn: {
    width: '100%',
    color: 'white',
    fontSize: '1.25rem',
    fontWeight: '700',
    padding: '1.5rem',
    borderRadius: '16px',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.75rem',
    transition: 'all 0.3s ease',
    boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
  },
  bookBtnIcon: {
    fontSize: '1.5rem',
  },
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.6)',
    zIndex: 100,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '1rem',
    backdropFilter: 'blur(4px)',
  },
  modalContent: {
    maxWidth: '450px',
    width: '100%',
    padding: '2.5rem',
    background: 'white',
    borderRadius: '24px',
    boxShadow: '0 25px 50px rgba(0,0,0,0.3)',
    textAlign: 'center',
  },
  modalIcon: {
    fontSize: '4rem',
    marginBottom: '1.5rem',
  },
  modalTitle: {
    fontSize: '2rem',
    fontWeight: 'bold',
    marginBottom: '1rem',
    color: '#1e293b',
  },
  modalText: {
    marginBottom: '2rem',
    color: '#64748b',
    fontSize: '1.1rem',
    lineHeight: '1.7',
  },
  modalButtons: {
    display: 'flex',
    gap: '1rem',
  },
  modalCancelBtn: {
    flex: 1,
    padding: '1rem',
    borderRadius: '12px',
    border: '2px solid #e2e8f0',
    backgroundColor: 'white',
    color: '#475569',
    fontWeight: '600',
    fontSize: '1rem',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  modalConfirmBtn: {
    flex: 1,
    padding: '1rem',
    borderRadius: '12px',
    border: 'none',
    color: 'white',
    fontWeight: '600',
    fontSize: '1rem',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
  },
};

export default BookNow;