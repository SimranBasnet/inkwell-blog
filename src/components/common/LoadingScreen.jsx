
const LoadingScreen = () =>(
    <div style = {styles.wrap}>
        <div style = {styles.logo}>✒ Inkwell.</div>
        <div styles = {styles.spinner}/>
    </div>
);

const styles = {
  wrap: {
    minHeight:      '100vh',
    display:        'flex',
    flexDirection:  'column',
    alignItems:     'center',
    justifyContent: 'center',
    background:     '#f2ede4',
    gap:            '1.5rem',
  },
  logo: {
    fontFamily: "'Playfair Display', serif",
    fontSize:   '2rem',
    color:      '#c0392b',
  },
  spinner: {
    width:       32,
    height:      32,
    border:      '3px solid #ddd5c5',
    borderTop:   '3px solid #c0392b',
    borderRadius:'50%',
    animation:   'spin .7s linear infinite',
  },
};

export default LoadingScreen;