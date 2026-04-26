import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth'; // Provides register(),loading, error, ClearError
import useForm from '../../hooks/useForm'; //Manages form state/vallidation
import { registerSchema } from '../../utils/validators'; //Schema likely validates name, emaail, password match/strength
import ROUTES from '../../routes/routePaths';
import usePageTitle from '../../hooks/usePageTitle'; //sets title("Create account")

const RegisterPage = () => {
  usePageTitle('Create account');

const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const navigate = useNavigate();
  const { register, loading, error, clearError } = useAuth();
  const { values, errors, touched, handleChange, handleBlur, validate } =
    useForm({ name: '', email: '', password: '', confirmPassword: '' }, registerSchema);  //handles state/values validation via registerSchema

  useEffect(() => { clearError(); }, []);   //on page load

  const handleSubmit = async (e) => {
    e.preventDefault();
    const isValid = await validate();
    if (!isValid) return;
    const result = await register(values);
    if (result && !result.error) {
      navigate(ROUTES.HOME);
    }
  };

  const fields = [
    { name: 'name',            label: 'Full Name',        type: 'text',     placeholder: 'Your name' },
    { name: 'email',           label: 'Email',            type: 'email',    placeholder: 'you@example.com' },
    { name: 'password',        label: 'Password',         type: 'password', placeholder: '••••••••' },
    { name: 'confirmPassword', label: 'Confirm Password', type: 'password', placeholder: '••••••••' },
  ];

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.logo}>✒ Inkwell.</h2>
        <h1 style={styles.title}>Start writing</h1>
        <p style={styles.sub}>Create your free account today.</p>

        {error && <div style={styles.alert}>{error}</div>}

        <form onSubmit={handleSubmit} noValidate>
          {fields.map((f) => (
            <div key={f.name} style={styles.group}>
              <label style={styles.label}>{f.label}</label>
              <input
                style={styles.input}
                type={
                f.name === 'password' 
                  ? (showPassword ? 'text' : 'password')
                  : f.name === 'confirmPassword'
                  ? (showConfirmPassword ? 'text' : 'password')
                  : f.type
              }
                name={f.name}
                value={values[f.name]}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder={f.placeholder}
              />

              {touched[f.name] && errors[f.name] && (
                <span style={styles.error}>{errors[f.name]}</span>
              )}
              {(f.name === 'password' || f.name === 'confirmPassword') && (
                <div style={styles.toggleContainer}>
                  <span
                  style={styles.toggleText}
                  onClick={() => {
                  if (f.name === 'password') setShowPassword(prev => !prev);
                  else setShowConfirmPassword(prev => !prev);
                }}
                  >
                    {f.name === 'password' ? (showPassword ? 'Hide' : 'Show') : (showConfirmPassword ? 'Hide' : 'Show')} password
                  </span>
                </div>
              )}
            </div>
          ))}

          <button style={styles.btn} type="submit" disabled={loading}>
            {loading ? 'Creating account…' : 'Create account'}
          </button>
        </form>

        <p style={styles.footer}>
          Already have one?{' '}
          <Link to={ROUTES.LOGIN} style={styles.link}>Sign in</Link>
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
      background: '#f2ede4',
      padding: '1rem'
   },

  card: {
      background: '#ffffff',
      border: '1px solid #ddd5c5',
      borderRadius: 16, padding: '2.5rem', 
      width: '100%',
      maxWidth: 420,
      boxShadow: '0 8px 32px rgba(0,0,0,.1)' 
    },

  logo: { 
    fontFamily: 'Georgia, serif',
     fontSize: '1.3rem', 
     color: '#c0392b',
      marginBottom: '1rem'
     },

  title:  {
     fontFamily: 'Georgia, serif', 
     fontSize: '1.9rem', 
     marginBottom: '.25rem', 
     color: '#1a1208'
     },

  sub:    { 
    color: '#8a7a65', 
    fontSize: '.9rem',
     marginBottom: '1.5rem' 
    },

  alert:  {
     background: '#fdecea', 
     color: '#b71c1c', 
     border: '1px solid #f5c6c6',
      borderRadius: 8, 
      padding: '.75rem 1rem', 
      fontSize: '.85rem', 
      marginBottom: '1rem'
     },

  group:  {
     marginBottom: '1rem' 
    },

  label:  {
     display: 'block', 
     fontSize: '.78rem', 
     fontWeight: 600, 
     textTransform: 'uppercase', 
     letterSpacing: '.06em', 
     color: '#8a7a65', 
     marginBottom: '.35rem' 
    },

  input:  { 
    width: '100%',
     padding: '.65rem .85rem', 
     border: '1.5px solid #ddd5c5', 
     borderRadius: 8, 
     fontSize: '.93rem', 
     fontFamily: 'inherit', 
     outline: 'none', 
     boxSizing: 'border-box' 
    },

  error:  { 
    color: '#e74c3c', 
    fontSize: '.78rem', 
    marginTop: '.3rem', 
    display: 'block' 
  },

  btn:    {
     width: '100%', 
     padding: '.7rem', 
     background: '#1a1208', 
     color: '#fff', 
     border: 'none', 
     borderRadius: 8, 
     fontSize: '.93rem', 
     fontWeight: 600, 
     cursor: 'pointer', 
     marginTop: '.5rem' 
    },

  footer: { 
    textAlign: 'center', 
    marginTop: '1.25rem', 
    fontSize: '.85rem', 
    color: '#8a7a65' 
  },

  link:   { 
    color: '#c0392b', 
    fontWeight: 600, 
    textDecoration: 'none' 
  },

  toggleContainer: {
    display: 'flex',
    justifyContent: 'flex-end',
    marginTop: '.3rem'
  },

  toggleText:{
    fontSize: '.75rem',
    cursor: 'pointer',
    color: '#c0392b'
  },
};

export default RegisterPage;    