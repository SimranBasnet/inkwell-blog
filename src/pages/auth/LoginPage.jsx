import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth'; //custom auth hook: provides login(), loading , error, clearError
import useForm from '../../hooks/useForm'; // custom form hook:manages values , errors , touched , handlers , validation
import { loginSchema } from '../../utils/validators'; // yup/Zod-like schemafor email/password validation
import ROUTES from '../../routes/routePaths'; 
import usePageTitle from '../../hooks/usePageTitle'; //sets document title to "Sign-in"

const LoginPage = () => {
  usePageTitle('Sign in');

  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  const { login, loading, error, clearError } = useAuth();
  const { values, errors, touched, handleChange, handleBlur, validate } =
    useForm({ email: '', password: '' }, loginSchema);

  useEffect(() => {
    clearError();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const isValid = await validate();
    if (!isValid) return;

    const result = await login(values);
    if (result && !result.error) {
      navigate(ROUTES.HOME);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.logo}>✒ Inkwell.</h2>
        <h1 style={styles.title}>Welcome back</h1>
        <p style={styles.sub}>Sign in to continue writing and reading.</p>

        {error && <div style={styles.alert}>{error}</div>}

        <form onSubmit={handleSubmit} noValidate>
          <div style={styles.group}>
            <label style={styles.label}>Email address</label>
            <input
              style={styles.input}
              type="email"
              name="email"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="you@example.com"
            />
            {touched.email && errors.email && (
              <span style={styles.error}>{errors.email}</span>
            )}
          </div>

          <div style={styles.group}>
            <label style={styles.label}>Password</label>
            <input
              style={styles.input}
              type={showPassword ? "text" :"password"}
              name="password"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="••••••••"
            />

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '.3rem' }}>
              <span
                style={{ fontSize: '.75rem', cursor: 'pointer', color: '#c0392b' }}
                onClick={() => setShowPassword(prev => !prev)}
              >
                {showPassword ? 'Hide' : 'Show'} password
              </span>
            </div>

            {touched.password && errors.password && (
              <span style={styles.error}>{errors.password}</span>
            )}
          </div>

          <button style={styles.btn} type="submit" disabled={loading}>
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <p style={styles.footer}>
          No account?{' '}
          <Link to={ROUTES.REGISTER} style={styles.link}>
            Create one free
          </Link>
        </p>

        <p style={styles.demo}>
          Demo: your@example.com / password
        </p>
      </div>
    </div>
  );
};

const styles = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#ffffff',
    padding: '1rem',
  },
  card: {
    background: '#ffffff',
    border: '1px solid #ddd5c5',
    borderRadius: 16,
    padding: '2.5rem',
    width: '100%',
    maxWidth: 420,
    boxShadow: '0 8px 32px rgba(0,0,0,.1)',
  },
  logo: {
    fontFamily: 'Georgia, serif',
    fontSize: '1.3rem',
    color: '#c0392b',
    marginBottom: '1rem',
  },
  title: {
    fontFamily: 'Georgia, serif',
    fontSize: '1.9rem',
    marginBottom: '.25rem',
    color: '#1a1208',
  },
  sub: {
    color: '#8a7a65',
    fontSize: '.9rem',
    marginBottom: '1.5rem',
  },
  alert: {
    background: '#fdecea',
    color: '#b71c1c',
    border: '1px solid #f5c6c6',
    borderRadius: 8,
    padding: '.75rem 1rem',
    fontSize: '.85rem',
    marginBottom: '1rem',
  },
  group: {
    marginBottom: '1rem',
  },
  label: {
    display: 'block',
    fontSize: '.78rem',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '.06em',
    color: '#8a7a65',
    marginBottom: '.35rem',
  },
  input: {
    width: '100%',
    padding: '.65rem .85rem',
    border: '1.5px solid #ddd5c5',
    borderRadius: 8,
    fontSize: '.93rem',
    fontFamily: 'inherit',
    outline: 'none',
    boxSizing: 'border-box',
  },
  error: {
    color: '#e74c3c',
    fontSize: '.78rem',
    marginTop: '.3rem',
    display: 'block',
  },
  btn: {
    width: '100%',
    padding: '.7rem',
    background: '#1a1208',
    color: '#fff',
    border: 'none',
    borderRadius: 8,
    fontSize: '.93rem',
    fontWeight: 600,
    cursor: 'pointer',
    marginTop: '.5rem',
  },
  footer: {
    textAlign: 'center',
    marginTop: '1.25rem',
    fontSize: '.85rem',
    color: '#8a7a65',
  },
  link: {
    color: '#c0392b',
    fontWeight: 600,
    textDecoration: 'none',
  },
  demo: {
    textAlign: 'center',
    marginTop: '.75rem',
    fontSize: '.75rem',
    color: '#8a7a65',
    background: '#f2ede4',
    padding: '.5rem',
    borderRadius: 6,
  },
};

export default LoginPage;