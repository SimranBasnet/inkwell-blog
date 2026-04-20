import { useNavigate } from "react-router-dom"
import ROUTES from "../routes/routePaths";
import usePageTitle from "../hooks/usePageTitle";

const NotFoundPage = () => {

    usePageTitle('Page not found');
    const navigate = useNavigate();

    return(
        <div className="page" style = {styles.wrap}>
            <div style = {styles.code}>404</div>
            <h1 style = {styles.title}>Page Not Found</h1>
            <p style={styles.sub}>
                The page you are lookinh for doesnot exist or have been moved.
            </p>
            <div style = {styles.actions}>
                <button 
                    className="btn brn-primary"
                    onClick ={ () => navigate(ROUTES.HOME)}
                >
                    Go to home
                </button>

                <button
                    className="btn btn-outline"
                    onClick = { () => navigate(-1)}
                >
                    Go back
                </button>
            </div>
        </div>
    )
}
    const styles = {
    wrap: {
        display:        'flex',
        flexDirection:  'column',
        alignItems:     'center',
        justifyContent: 'center',
        textAlign:      'center',
        paddingTop:     '5rem',
    },
    code: {
        fontFamily:   "'Playfair Display', serif",
        fontSize:     '7rem',
        lineHeight:   1,
        color:        'var(--border-2)',
        marginBottom: '1rem',
        userSelect:   'none',
    },
    title: {
        fontFamily:   "'Playfair Display', serif",
        fontSize:     '2rem',
        color:        'var(--ink)',
        marginBottom: '.75rem',
    },
    sub: {
        color:        'var(--ink-3)',
        fontSize:     '.93rem',
        marginBottom: '2rem',
        maxWidth:     360,
    },
    actions: {
        display: 'flex',
        gap:     '.75rem',
    },
    };

export default NotFoundPage;