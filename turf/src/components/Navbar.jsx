// import { Link, useNavigate } from 'react-router-dom';
// import { useAuth } from '../context/authContext';
// import { useState } from 'react';

// const Navbar = () => {
//   const { isAuthenticated, user, logout } = useAuth();
//   const navigate = useNavigate();
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

//   const handleLogout = () => {
//     logout();
//     navigate('/');
//     setMobileMenuOpen(false);
//   };

//   const navStyle = {
//     background: 'linear-gradient(135deg, #1a5f7a 0%, #57c5b6 100%)',
//     boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
//     position: 'sticky',
//     top: 0,
//     zIndex: 50,
//   };

//   const buttonStyle = {
//     backgroundColor: 'rgba(255,255,255,0.2)',
//     color: 'white',
//     border: '2px solid white',
//     padding: '0.5rem 1rem',
//     borderRadius: '4px',
//     cursor: 'pointer',
//   };

//   const primaryButtonStyle = {
//     backgroundColor: 'white',
//     color: '#1a5f7a',
//     padding: '0.5rem 1rem',
//     borderRadius: '4px',
//     cursor: 'pointer',
//     border: 'none',
//   };

//   return (
//     <nav style={navStyle}>
//       <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '1rem 1.5rem' }}>
//         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//           <Link to="/" style={{ textDecoration: 'none' }}>
//             <h1 style={{ fontSize: '1.75rem', fontWeight: 'bold', color: 'white', margin: 0 }}>
//               Turf Mania
//             </h1>
//           </Link>

//           {/* Desktop Menu */}
//           <div style={{ display: 'none', gap: '2rem', alignItems: 'center' }} className="desktop-menu">
//             <Link to="/" style={{ color: 'white', textDecoration: 'none', fontWeight: '500' }}>
//               Home
//             </Link>
//             <Link to="/book-now" style={{ color: 'white', textDecoration: 'none', fontWeight: '500' }}>
//               Book Now
//             </Link>
//             {isAuthenticated && (
//               <Link to="/dashboard" style={{ color: 'white', textDecoration: 'none', fontWeight: '500' }}>
//                 Dashboard
//               </Link>
//             )}

//             {isAuthenticated ? (
//               <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
//                 <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'white' }}>
//                   <span>👤</span>
//                   <span>{user?.name || 'User'}</span>
//                 </div>
//                 <button
//                   onClick={handleLogout}
//                   style={buttonStyle}
//                 >
//                   Logout
//                 </button>
//               </div>
//             ) : (
//               <div style={{ display: 'flex', gap: '0.75rem' }}>
//                 <button
//                   onClick={() => navigate('/login')}
//                   style={buttonStyle}
//                 >
//                   Login
//                 </button>
//                 <button
//                   onClick={() => navigate('/signup')}
//                   style={primaryButtonStyle}
//                 >
//                   Sign Up
//                 </button>
//               </div>
//             )}
//           </div>

//           {/* Mobile Menu Button */}
//           <button
//             onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//             style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}
//             className="mobile-menu-button"
//           >
//             {mobileMenuOpen ? <span>✕</span> : <span>☰</span>}
//           </button>
//         </div>

//         {/* Mobile Menu */}
//         {mobileMenuOpen && (
//           <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.3)' }}>
//             <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
//               <Link
//                 to="/"
//                 onClick={() => setMobileMenuOpen(false)}
//                 style={{ color: 'white', textDecoration: 'none', fontWeight: '500' }}
//               >
//                 Home
//               </Link>
//               <Link
//                 to="/book-now"
//                 onClick={() => setMobileMenuOpen(false)}
//                 style={{ color: 'white', textDecoration: 'none', fontWeight: '500' }}
//               >
//                 Book Now
//               </Link>
//               {isAuthenticated && (
//                 <Link
//                   to="/dashboard"
//                   onClick={() => setMobileMenuOpen(false)}
//                   style={{ color: 'white', textDecoration: 'none', fontWeight: '500' }}
//                 >
//                   Dashboard
//                 </Link>
//               )}

//               {isAuthenticated ? (
//                 <>
//                   <div style={{ color: 'white', padding: '0.5rem 0' }}>Welcome, {user?.name || 'User'}</div>
//                   <button onClick={handleLogout} style={primaryButtonStyle}>
//                     Logout
//                   </button>
//                 </>
//               ) : (
//                 <>
//                   <button
//                     onClick={() => {
//                       navigate('/login');
//                       setMobileMenuOpen(false);
//                     }}
//                     style={buttonStyle}
//                   >
//                     Login
//                   </button>
//                   <button
//                     onClick={() => {
//                       navigate('/signup');
//                       setMobileMenuOpen(false);
//                     }}
//                     style={primaryButtonStyle}
//                   >
//                     Sign Up
//                   </button>
//                 </>
//               )}
//             </div>
//           </div>
//         )}
//       </div>

//       <style>{`
//         @media (min-width: 768px) {
//           .desktop-menu {
//             display: flex !important;
//           }
//           .mobile-menu-button {
//             display: none;
//           }
//         }
//       `}</style>
//     </nav>
//   );
// };

// export default Navbar;
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/authContext';
import { useState } from 'react';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileMenuOpen(false);
  };

  return (
    <>
      <nav style={styles.nav}>
        <div style={styles.container}>
          <div style={styles.flexContainer}>
            <Link to="/" style={styles.logoLink}>
              <div style={styles.logoContainer}>
                <span style={styles.logoIcon}>🏟️</span>
                <h1 style={styles.logoText}>Turf Mania</h1>
              </div>
            </Link>

            {/* Desktop Menu */}
            <div style={styles.desktopMenu} className="desktop-menu">
              <Link to="/" style={styles.navLink}>
                Home
              </Link>
              <Link to="/book-now" style={styles.navLink}>
                Book Now
              </Link>
              {isAuthenticated && (
                <Link to="/dashboard" style={styles.navLink}>
                  Dashboard
                </Link>
              )}

              {isAuthenticated ? (
                <div style={styles.authContainer}>
                  <div style={styles.userInfo}>
                    <div style={styles.userAvatar}>
                      {user?.name?.charAt(0).toUpperCase() || 'U'}
                    </div>
                    <span style={styles.userName}>{user?.name || 'User'}</span>
                  </div>
                  <button onClick={handleLogout} style={styles.logoutBtn}>
                    Logout
                  </button>
                </div>
              ) : (
                <div style={styles.authButtons}>
                  <button onClick={() => navigate('/login')} style={styles.loginBtn}>
                    Login
                  </button>
                  <button onClick={() => navigate('/signup')} style={styles.signupBtn}>
                    Sign Up
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              style={styles.mobileMenuBtn}
              className="mobile-menu-button"
            >
              <span style={styles.menuIcon}>
                {mobileMenuOpen ? '✕' : '☰'}
              </span>
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div style={styles.mobileMenu}>
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                style={styles.mobileNavLink}
              >
                Home
              </Link>
              <Link
                to="/book-now"
                onClick={() => setMobileMenuOpen(false)}
                style={styles.mobileNavLink}
              >
                Book Now
              </Link>
              {isAuthenticated && (
                <Link
                  to="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  style={styles.mobileNavLink}
                >
                  Dashboard
                </Link>
              )}

              {isAuthenticated ? (
                <div style={styles.mobileAuthContainer}>
                  <div style={styles.mobileUserInfo}>
                    Welcome, {user?.name || 'User'}
                  </div>
                  <button onClick={handleLogout} style={styles.mobileLogoutBtn}>
                    Logout
                  </button>
                </div>
              ) : (
                <div style={styles.mobileAuthButtons}>
                  <button
                    onClick={() => {
                      navigate('/login');
                      setMobileMenuOpen(false);
                    }}
                    style={styles.mobileLoginBtn}
                  >
                    Login
                  </button>
                  <button
                    onClick={() => {
                      navigate('/signup');
                      setMobileMenuOpen(false);
                    }}
                    style={styles.mobileSignupBtn}
                  >
                    Sign Up
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </nav>

      <style>{`
        @media (min-width: 768px) {
          .desktop-menu {
            display: flex !important;
          }
          .mobile-menu-button {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
};

const styles = {
  nav: {
    background: 'linear-gradient(135deg, #1a5f7a 0%, #159895 50%, #57c5b6 100%)',
    boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
    position: 'sticky',
    top: 0,
    zIndex: 50,
    backdropFilter: 'blur(10px)',
  },
  container: {
    maxWidth: '1280px',
    margin: '0 auto',
    padding: '1rem 1.5rem',
  },
  flexContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logoLink: {
    textDecoration: 'none',
  },
  logoContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  logoIcon: {
    fontSize: '2rem',
    animation: 'bounce 2s infinite',
  },
  logoText: {
    fontSize: '1.875rem',
    fontWeight: 'bold',
    color: 'white',
    margin: 0,
    letterSpacing: '0.5px',
    textShadow: '2px 2px 4px rgba(0,0,0,0.2)',
  },
  desktopMenu: {
    display: 'none',
    gap: '2rem',
    alignItems: 'center',
  },
  navLink: {
    color: 'white',
    textDecoration: 'none',
    fontWeight: '600',
    fontSize: '1rem',
    position: 'relative',
    padding: '0.5rem 0',
    transition: 'all 0.3s ease',
  },
  authContainer: {
    display: 'flex',
    gap: '1.5rem',
    alignItems: 'center',
  },
  userInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    color: 'white',
    backgroundColor: 'rgba(255,255,255,0.15)',
    padding: '0.5rem 1rem',
    borderRadius: '50px',
    backdropFilter: 'blur(10px)',
  },
  userAvatar: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    backgroundColor: 'white',
    color: '#1a5f7a',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
    fontSize: '1rem',
  },
  userName: {
    fontWeight: '600',
  },
  logoutBtn: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    color: 'white',
    border: '2px solid white',
    padding: '0.625rem 1.5rem',
    borderRadius: '50px',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'all 0.3s ease',
    fontSize: '0.95rem',
  },
  authButtons: {
    display: 'flex',
    gap: '0.75rem',
  },
  loginBtn: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    color: 'white',
    border: '2px solid white',
    padding: '0.625rem 1.5rem',
    borderRadius: '50px',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'all 0.3s ease',
    fontSize: '0.95rem',
  },
  signupBtn: {
    backgroundColor: 'white',
    color: '#1a5f7a',
    padding: '0.625rem 1.5rem',
    borderRadius: '50px',
    cursor: 'pointer',
    border: 'none',
    fontWeight: '600',
    transition: 'all 0.3s ease',
    fontSize: '0.95rem',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
  },
  mobileMenuBtn: {
    background: 'none',
    border: 'none',
    color: 'white',
    cursor: 'pointer',
    padding: '0.5rem',
  },
  menuIcon: {
    fontSize: '1.75rem',
    fontWeight: 'bold',
  },
  mobileMenu: {
    marginTop: '1rem',
    paddingTop: '1rem',
    borderTop: '2px solid rgba(255,255,255,0.2)',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    animation: 'slideDown 0.3s ease',
  },
  mobileNavLink: {
    color: 'white',
    textDecoration: 'none',
    fontWeight: '600',
    fontSize: '1.1rem',
    padding: '0.75rem',
    borderRadius: '8px',
    transition: 'all 0.3s ease',
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  mobileAuthContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    marginTop: '0.5rem',
  },
  mobileUserInfo: {
    color: 'white',
    padding: '0.75rem',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: '8px',
    fontWeight: '600',
    textAlign: 'center',
  },
  mobileLogoutBtn: {
    backgroundColor: 'white',
    color: '#1a5f7a',
    padding: '0.875rem',
    borderRadius: '8px',
    cursor: 'pointer',
    border: 'none',
    fontWeight: '600',
    fontSize: '1rem',
  },
  mobileAuthButtons: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  mobileLoginBtn: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    color: 'white',
    border: '2px solid white',
    padding: '0.875rem',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '1rem',
  },
  mobileSignupBtn: {
    backgroundColor: 'white',
    color: '#1a5f7a',
    padding: '0.875rem',
    borderRadius: '8px',
    cursor: 'pointer',
    border: 'none',
    fontWeight: '600',
    fontSize: '1rem',
  },
};

export default Navbar;