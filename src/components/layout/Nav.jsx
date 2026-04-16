import { useNavigate , Link} from "react-router-dom";
import useTheme from "../../hooks/useTheme";
import useAuth from "../../hooks/useAuth";
import ROUTES from "../../routes/routePaths";

const Nav = () => {
    const { user , isAuthenticated , logout } = useAuth();
    const { isDark , toggleTheme } = useTheme();
    const navigate = useNavigate();

    return (
        <nav style={styles.nav}>
            <div style={styles.brand} onClick={() => navigate(ROUTES.HOME)}>
                ✒ Inkwell<span style={{ color: '#e74c3c' }}>.</span>
            </div>

           {/* link */}
            <div style={styles.links}>

      
            <button style={styles.themeBtn} onClick={toggleTheme} title="Toggle theme">
                {isDark ? '☀' : '🌙'}
            </button>

            { isAuthenticated ? (
                <>
                    <span style = {styles.greeting}>
                        Hello , {user?.name?.split(' ') [0]}
                    </span>
                    <button
                        style = {styles.navBtn}
                        onClick={() => navigate(ROUTES.DASHBOARD)}
                    >
                        Dashboard
                    </button>
                    <button
                        style={{...styles.navBtn , ...styles.navBtnPrimary }}
                        onClick = {() => navigate(ROUTES.NEW_POST)}
                    >
                        + Write
                    </button>
                    <button style={styles.navBtn} onClick={logout}>
                        Sign Out
                    </button>
                </>
            ) : (
                <>
                    <button
                        style = {styles.navBtn}
                        onClick={() => navigate(ROUTES.LOGIN)}
                    >
                        Sign in
                    </button>
                    <button
                        style={{ ...styles.navBtn, ...styles.navBtnPrimary}}
                        onClick={() => navigate(ROUTES.REGISTER)}
                    >
                        Get Started
                    </button>
                </>
            )}
            </div>
        </nav>
    );
};


const styles = {
  nav: {
    background:      '#1a1208',
    color:           '#fff',
    padding:         '0 2rem',
    display:         'flex',
    alignItems:      'center',
    justifyContent:  'space-between',
    height:          58,
    position:        'sticky',
    top:             0,
    zIndex:          100,
    boxShadow:       '0 2px 16px rgba(0,0,0,.25)',
  },
  brand: {
    fontFamily: "'Playfair Display', serif",
    fontSize:   '1.5rem',
    color:      '#fff',
    cursor:     'pointer',
    userSelect: 'none',
  },
  links: {
    display:    'flex',
    alignItems: 'center',
    gap:        '.5rem',
  },
  greeting: {
    fontSize:    '.82rem',
    color:       'rgba(255,255,255,.6)',
    marginRight: '.25rem',
  },

 
  navBtn: {
    background:        'none',
    borderWidth:       '1.5px',
    borderStyle:       'solid',
    borderColor:       'rgba(255,255,255,.25)',   
    color:             'rgba(255,255,255,.85)',
    padding:           '.35rem .9rem',
    borderRadius:      6,
    cursor:            'pointer',
    fontSize:          '.82rem',
    fontWeight:        500,
    fontFamily:        "'DM Sans', sans-serif",
    transition:        'all .2s',
  },


  navBtnPrimary: {
    background:        '#c0392b',
    borderWidth:       '1.5px',
    borderStyle:       'solid',
    borderColor:       '#c0392b',                
    color:             '#fff',
    padding:           '.35rem .9rem',
    borderRadius:      6,
    cursor:            'pointer',
    fontSize:          '.82rem',
    fontWeight:        500,
    fontFamily:        "'DM Sans', sans-serif",
    transition:        'all .2s',
  },


  themeBtn: {
    background:        'none',
    borderWidth:       '1.5px',
    borderStyle:       'solid',
    borderColor:       'rgba(255,255,255,.2)',   
    width:             32,
    height:            32,
    borderRadius:      6,
    cursor:            'pointer',
    color:             'rgba(255,255,255,.7)',
    display:           'flex',
    alignItems:        'center',
    justifyContent:    'center',
    fontSize:          '1rem',
    transition:        'all .2s',
  },
};

export default Nav;