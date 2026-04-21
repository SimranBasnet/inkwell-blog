import { useNavigate } from "react-router-dom";
import usePosts from '../../hooks/usePosts';
import TagBadge from '../common/TagBadge';
import { formatDate , truncate , calcReadTime , formatViews } from '../../utils/formatters';
import ROUTES from '../../routes/routePaths';

const PostCard =  ({ 
                post,
                currentUser,
                showActions = false,
                onEdit,
                onDelete,
}) => {
    const navigate = useNavigate();
    
    const isOwner = currentUser && post .userId === currentUser.id;
    const coverLetter = post.title?.charAt(0).toUpperCase(); 
    
    const goToDetail = () => {
        navigate(ROUTES.POST_DETAIL.replace(':id', post.id));
    };

    return (
        <div style={styles.cards} className="post-card-hover">

            <div style={styles.cover} onClick={goToDetail}>
                <span style={styles.coverLetter}>{coverLetter}</span>
                    {isOwner && <span style={styles.ownerBadge}>Your post</span>}
            </div>

            <div style={styles.body}>

            <div style={styles.tags}>
                {post.tags?.map((tag) => (
                    <TagBadge key={tag} tag={tag} />
        ))}

            </div>
                <h2 style={styles.title} onClick={goToDetail}>
                    {post.title}
                </h2>

            <p style={styles.excerpt}>
                {truncate(post.body, 130)}
            </p>

        <div style={styles.meta}>
            <div style={styles.metaLeft}>
                <span style={styles.author}>
                    {isOwner
                    ? 'You'
                    : post.authorName || 'Anonymous'}
                </span>
            
                <span style={styles.metaDot}>·</span>
                    <span style={styles.metaText}>
                        {formatDate(post.createdAt)}
                    </span>
                <span style={styles.metaDot}>·</span>
                <span style={styles.metaText}>
                    {post.readTime || calcReadTime(post.body)} min read
                </span>
                <span style={styles.metaDot}>·</span>
                <span style={styles.metaText}>
                    {formatViews(post.views || 0)} views
                </span>
            </div>

            <div style={styles.actions}>
                <button style={styles.readBtn} onClick={goToDetail}>
                    Read →
                </button>
                {showActions && isOwner && (

                <>
                    <button
                        style={styles.editBtn}
                        onClick={(e) => { e.stopPropagation(); onEdit?.(post); }}
                    >
                        Edit
                    </button>
                    <button
                        style={styles.deleteBtn}
                        onClick={(e) => { e.stopPropagation(); onDelete?.(post); }}
                    >
                        Delete
                    </button>
                </>
                )}
            </div>
        </div>

        </div>
    </div>
    );
};

const styles = {
    cards : {
            background:   'var(--paper)',
            border:       '1px solid var(--border)',
            borderRadius: 'var(--r-lg)',
            overflow:     'hidden',
            boxShadow:    'var(--shadow)',
            display:      'flex',
            flexDirection:'column',
            transition:   'transform .2s, box-shadow .2s',
            cursor:       'default',
        },
         cover: {
            height:         160,
            background:     'linear-gradient(135deg, var(--paper-2) 0%, var(--paper-3) 100%)',
            borderBottom:   '1px solid var(--border)',
            display:        'flex',
            alignItems:     'center',
            justifyContent: 'center',
            position:       'relative',
            cursor:         'pointer',
            overflow:       'hidden',
        },
        coverLetter: {
            fontFamily: "'Playfair Display', serif",
            fontSize:   '6rem',
            color:      'var(--border-2)',
            opacity:    .25,
            lineHeight: 1,
            userSelect: 'none',
        },
        ownerBadge: {
            position:     'absolute',
            top:          10,
            left:         10,
            background:   'var(--ink)',
            color:        '#fff',
            fontSize:     '.65rem',
            fontWeight:   700,
            textTransform:'uppercase',
            letterSpacing:'.06em',
            padding:      '.2rem .5rem',
            borderRadius: 4,
        },
        body: {
            padding:       '1.25rem',
            flex:          1,
            display:       'flex',
            flexDirection: 'column',
        },
        tags: {
            display:      'flex',
            flexWrap:     'wrap',
            gap:          '.35rem',
            marginBottom: '.75rem',
        },
        title: {
            fontFamily:   "'Playfair Display', serif",
            fontSize:     '1.15rem',
            lineHeight:   1.3,
            marginBottom: '.5rem',
            color:        'var(--ink)',
            cursor:       'pointer',
        },
        excerpt: {
            fontSize:   '.85rem',
            color:      'var(--ink-3)',
            lineHeight: 1.65,
            flex:       1,
        },
        meta: {
            display:       'flex',
            alignItems:    'center',
            justifyContent:'space-between',
            marginTop:     '1rem',
            paddingTop:    '.85rem',
            borderTop:     '1px solid var(--border)',
            flexWrap:      'wrap',
            gap:           '.5rem',
        },
        metaLeft: {
            display:    'flex',
            alignItems: 'center',
            flexWrap:   'wrap',
            gap:        '.25rem',
        },
        author: {
            fontSize:   '.78rem',
            fontWeight: 600,
            color:      'var(--ink-2)',
        },
        metaDot: {
            color:    'var(--ink-3)',
            fontSize: '.78rem',
        },
        metaText: {
            fontSize: '.78rem',
            color:    'var(--ink-3)',
        },
        actions: {
            display: 'flex',
            gap:     '.3rem',
        },
        readBtn: {
            background:   'none',
            border:       'none',
            color:        'var(--ink-3)',
            fontSize:     '.82rem',
            fontWeight:   600,
            cursor:       'pointer',
            padding:      '.3rem .5rem',
            borderRadius: 6,
            transition:   'color .2s',
        },
        editBtn: {
            background:   'none',
            border:       '1.5px solid var(--border-2)',
            color:        'var(--ink-2)',
            fontSize:     '.78rem',
            fontWeight:   600,
            cursor:       'pointer',
            padding:      '.3rem .65rem',
            borderRadius: 6,
            transition:   'all .2s',
        },
        deleteBtn: {
            background:   'var(--accent)',
            border:       'none',
            color:        '#fff',
            fontSize:     '.78rem',
            fontWeight:   600,
            cursor:       'pointer',
            padding:      '.3rem .65rem',
            borderRadius: 6,
            transition:   'all .2s',
        },
    };
    

export default PostCard;