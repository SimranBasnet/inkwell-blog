import { useEffect, useState } from "react"

const Toast = ({ message , type = 'success' , duration = 3000, onClose}) => {
    const [visible , setVisible] = useState(false);
    const [ leaving , setLeaving ] = useState(false);

    useEffect(() => {
        if (!message) return;

        requestAnimationFrame(() => setVisible(true));

        const leaveTimer = setTimeout(() => setLeaving(true), duration -300);
        const closeTimer = setTimeout(() => {
            setLeaving(false);
            setVisible(false);
            onClose?.();
        }, duration);
        
        return () => {
            clearTimeout(leaveTimer);
            clearTimeout(closeTimer);
        };
    }, [message]);

    if (!message) return null;

    const bg = type === 'success'
    ?'#1b5e20'
    : type === 'error'
    ? '#b71c1c'
    : '#1a1208';

    return(
    <div style={{
        ...styles.toast,
        background:  bg,
        opacity:     visible && !leaving ? 1 : 0,
        transform:   visible && !leaving
            ? 'translateY(0)'
            : 'translateY(20px)',
    }}>
        <span style={styles.icon}>
            {type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ'}
        </span>
        {message}
        <button style={styles.closeBtn} onClick={onClose}>✕</button>
    </div>
    );
};

    const styles = {
        toast: {
            position:     'fixed',
            bottom:       '2rem',
            left:         '50%',
            transform:    'translateX(-50%) translateY(20px)',
            color:        '#fff',
            padding:      '.85rem 1.5rem',
            borderRadius: 10,
            fontSize:     '.9rem',
            fontWeight:   500,
            display:      'flex',
            alignItems:   'center',
            gap:          '.6rem',
            zIndex:       300,
            boxShadow:    '0 8px 32px rgba(0,0,0,.25)',
            minWidth:     260,
            maxWidth:     420,
            transition:   'opacity .3s ease, transform .3s ease',
            whiteSpace:   'nowrap',
        },
        icon: {
            fontWeight:   700,
            fontSize:     '1rem',
            flexShrink:   0,
        },
        closeBtn: {
            background: 'none',
            border:     'none',
            color:      'rgba(255,255,255,.7)',
            cursor:     'pointer',
            fontSize:   '.85rem',
            marginLeft: 'auto',
            padding:    '0 0 0 .5rem',
            flexShrink: 0,
        },
    };

export default Toast;
