import { useNavigate } from "react-router-dom";
import useTheme from "../../hooks/useTheme";
import useAuth from "../../hooks/useAuth";
import ROUTES from "../../routes/routePaths";
import { useState } from "react";

const Nav = () => {
  const { user, isAuthenticated, logout } = useAuth();          //custom hook for authentication stste
  const { isDark, toggleTheme } = useTheme();                  //custom hook for dark/light theme state toogle
  const navigate = useNavigate();                               //programmatic navigation
  const [menuOpen, setMenuOpen] = useState(false);

  const close = () => setMenuOpen(false);                       
  const navTo = (route) => { navigate(route); close(); };       //close mobile menu

  return (
 
    <>
      
      <style>{responsiveCSS}</style>

      <nav style={styles.nav}>

        {/* Brand */}
        <div style={styles.brand} onClick={() => navigate(ROUTES.HOME)}>
          ✒ Inkwell<span style={{ color: "#e74c3c" }}>.</span>
        </div>

        <div style={styles.desktopLinks} className="nav-desktop-links">
          <button style={styles.themeBtn} onClick={toggleTheme} title="Toggle theme">
            {isDark ? "☀" : "🌙"}
          </button>

          {isAuthenticated ? (
            <>
              <span style={styles.greeting}>
                Hello, {user?.name?.split(" ")[0]}
              </span>
              <button style={styles.navBtn} onClick={() => navigate(ROUTES.DASHBOARD)}>
                Dashboard
              </button>
              <button
                style={{ ...styles.navBtn, ...styles.navBtnPrimary }}
                onClick={() => navigate(ROUTES.NEW_POST)}
              >
                + Write
              </button>
              <button style={styles.navBtn} onClick={logout}>
                Sign Out
              </button>
            </>
          ) : (
            <>
              <button style={styles.navBtn} onClick={() => navigate(ROUTES.LOGIN)}>
                Sign in
              </button>
              <button
                style={{ ...styles.navBtn, ...styles.navBtnPrimary }}
                onClick={() => navigate(ROUTES.REGISTER)}
              >
                Get Started
              </button>
            </>
          )}
        </div>

        {/* Mobile: theme + hamburger */}
        <div style={styles.mobileRight} className="nav-mobile-right">
          <button style={styles.themeBtn} onClick={toggleTheme} title="Toggle theme">
            {isDark ? "☀" : "🌙"}
          </button>
          <button
            style={styles.hamburger}
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

      </nav>

     
      {menuOpen && (
        <div style={styles.mobileMenu}>
          {isAuthenticated ? (
            <>
              <div style={styles.mobileUser}>
                Signed in as <strong>{user?.name}</strong>
              </div>
              <button style={styles.mobileBtn} onClick={() => navTo(ROUTES.HOME)}>
                Home
              </button>
              <button style={styles.mobileBtn} onClick={() => navTo(ROUTES.DASHBOARD)}>
                Dashboard
              </button>
              <button style={styles.mobileBtn} onClick={() => navTo(ROUTES.NEW_POST)}>
                + Write a post
              </button>
              <button
                style={{ ...styles.mobileBtn, color: "#e74c3c" }}
                onClick={() => { logout(); close(); }}
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <button style={styles.mobileBtn} onClick={() => navTo(ROUTES.LOGIN)}>
                Sign in
              </button>
              <button style={styles.mobileBtn} onClick={() => navTo(ROUTES.REGISTER)}>
                Get started
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
};

const styles = {
  nav: {
    background: "#1a1208",
    color: "#fff",
    padding: "0 2rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    height: 58,
    position: "sticky",
    top: 0,
    zIndex: 100,
    boxShadow: "0 2px 16px rgba(0,0,0,.25)",
  },
  brand: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "1.5rem",
    color: "#fff",
    cursor: "pointer",
    userSelect: "none",
    flexShrink: 0,
  },

  desktopLinks: {
    display: "flex",
    alignItems: "center",
    gap: ".5rem",
  },

  mobileRight: {
    display: "none",
    alignItems: "center",
    gap: ".5rem",
  },
  greeting: {
    fontSize: ".82rem",
    color: "rgba(255,255,255,.6)",
    marginRight: ".25rem",
  },
  navBtn: {
    background: "none",
    border: "1.5px solid rgba(255,255,255,.25)",
    color: "rgba(255,255,255,.85)",
    padding: ".35rem .9rem",
    borderRadius: 6,
    cursor: "pointer",
    fontSize: ".82rem",
    fontWeight: 500,
    fontFamily: "'DM Sans', sans-serif",
    transition: "all .2s",
    whiteSpace: "nowrap",
  },
  
  navBtnPrimary: {
    background: "#c0392b",
    borderColor: "#c0392b",
    color: "#fff",
  },

  themeBtn: {
    background: "none",
    border: "1.5px solid rgba(255,255,255,.2)",
    width: 32,
    height: 32,
    borderRadius: 6,
    cursor: "pointer",
    color: "rgba(255,255,255,.7)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "1rem",
    transition: "all .2s",
    flexShrink: 0,
  },
  hamburger: {
    background: "none",
    border: "1.5px solid rgba(255,255,255,.25)",
    color: "rgba(255,255,255,.85)",
    width: 36,
    height: 36,
    borderRadius: 6,
    cursor: "pointer",
    fontSize: "1.1rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  mobileMenu: {
    background: "#26211a",
    borderBottom: "1px solid #3a3025",
    padding: "1rem 1.5rem",
    display: "flex",
    flexDirection: "column",
    gap: ".4rem",
    position: "sticky",
    top: 58,
    zIndex: 99,
  },
  mobileUser: {
    fontSize: ".82rem",
    color: "rgba(255,255,255,.5)",
    paddingBottom: ".5rem",
    borderBottom: "1px solid rgba(255,255,255,.1)",
    marginBottom: ".25rem",
  },
  mobileBtn: {
    background: "none",
    border: "none",
    color: "rgba(255,255,255,.85)",
    fontSize: ".93rem",
    fontFamily: "'DM Sans', sans-serif",
    fontWeight: 500,
    padding: ".6rem 0",
    cursor: "pointer",
    textAlign: "left",
    borderBottom: "1px solid rgba(255,255,255,.06)",
    transition: "color .2s",
  },
};


const responsiveCSS = `
  @media (max-width: 768px) {
    .nav-desktop-links { display: none !important; }
    .nav-mobile-right  { display: flex !important; }
  }
  @media (min-width: 769px) {
    .nav-mobile-right  { display: none !important; }
  }
`;


export default Nav;