import { Component } from "react";

class ErrorBoundary extends Component{
    constructor (props) {
        super(props);
        this.state = {hasError: false , error: null };  // tracks wheather an error has been caught and store the error object for display
    }

    static getDerivedStateFromError(error) {              //throws an eroor and retunrs the object to update the state
        return {hasError: true, error};
    }

    componentDidCatch(error, info) {                 //use for side effect like logging errors to an external monitoring service or simply to the console
        console.error('ErrorBoundary caught:', error, info);
    }

    render () {
        if (this.state.hasError) {
            return (
                <div style={styles.wrap}>
                    <div style={styles.icon}>⚠</div>
                    <h1 style={styles.title}>Something went wrong</h1>
                    <p style={styles.sub}>
                        {this.state.error?.message || 'An unexpected error occurred.'}
                    </p>
                    <button
                        style={styles.btn}
                        onClick={() => window.location.replace('/')}
                    >
                        Reload app
                    </button>
                </div> 
            );
        }
        return this .props.children;
    }
}


const styles = {
  wrap: {
    minHeight:      '100vh',
    display:        'flex',
    flexDirection:  'column',
    alignItems:     'center',
    justifyContent: 'center',
    padding:        '2rem',
    textAlign:      'center',
    fontFamily:     "'DM Sans', sans-serif",
    background:     '#f2ede4',
  },

  icon:  { 
    fontSize: '3rem', 
    marginBottom: '1rem', 
    opacity: .5 
},

  title: { 
    fontFamily: "'Playfair Display', serif", 
    fontSize: '2rem', 
    color: '#1a1208', 
    marginBottom: '.75rem' 
},

  sub:   { 
    color: '#8a7a65', 
    fontSize: '.93rem', 
    marginBottom: '2rem', 
    maxWidth: 400 
},

  btn:   { 
    background: '#1a1208', 
    color: '#fff', 
    border: 'none', 
    padding: '.7rem 1.5rem', 
    borderRadius: 8, 
    fontSize: '.93rem', 
    fontWeight: 600, 
    cursor: 'pointer' 
},

};

export default ErrorBoundary;