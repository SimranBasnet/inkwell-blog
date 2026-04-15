import { useNavigate } from "react-router-dom";
import TagBadge from "../../components/common/TagBadge";
import ROUTES from "../../routes/routePaths";
import { formatDate , calcReadTime , formatViews } from "../../utils/formatters";

 const PostDetailPage = ({ post , currentUser , onEdit , onDelete}) => {
        const navigate = useNavigate();
        const isOwner = currentUser && post.userId  === currentUser.id;

        const renderBody = (text = '') =>
            text.split('\n\n').map((para ,i) => (
                <p key = {i} style={styles.para}>
                    {para.split ('\n').map ((line , j) => (
                        <span key = {j}>
                            {line}
                            {j < para.split('\n').length -1 && <br/>}
                        </span>
                    ))}
                </p>
            ));

    return (
        <div>

        <button className="back-link" onClick={() => navigate(ROUTES.HOME)}>
            ← Back to posts
        </button>

     
        <div style={styles.headerCard}>

        
        <div style={styles.tags}>
            {post.tags?.map((tag) => (
                <TagBadge key={tag} tag={tag} />
            ))}
        </div>

        
        <h1 style={styles.title}>{post.title}</h1>

        
        <div style={styles.metaRow}>
            <span>
                By{' '}
                <strong style={{ color: 'var(--ink-2)' }}>
                    {isOwner ? 'You' : post.authorName || 'Anonymous'}
                </strong>
            </span>

            <span style={styles.metaDot}>·</span>
            <span>{formatDate(post.createdAt)}</span>
            <span style={styles.metaDot}>·</span>
            <span>{post.readTime || calcReadTime(post.body)} min read</span>
            <span style={styles.metaDot}>·</span>
            <span>{formatViews(post.views || 0)} views</span>
        </div>

        
        {isOwner && (
            <div style={styles.ownerActions}>
                <button
                className="btn btn-outline btn-sm"
                onClick={() =>
                navigate(ROUTES.EDIT_POST.replace(':id', post.id))
                }
                >
                    Edit post
                </button>

                <button
                    className="btn btn-danger btn-sm"
                    onClick={() => onDelete?.(post)}
                >
                    Delete post
                </button>
            </div>
            )}
        </div>

   
        <div style={styles.bodyCard}>
            {renderBody(post.body)}
        </div>

    </div>
    );
};

const style ={
            headerCard: {
                background:   'var(--paper)',
                border:       '1px solid var(--border)',
                borderRadius: 'var(--r-lg)',
                padding:      '2.5rem 2.5rem 2rem',
                marginBottom: '1.5rem',
                boxShadow:    'var(--shadow)',
            },
            tags: {
                display:      'flex',
                flexWrap:     'wrap',
                gap:          '.35rem',
                marginBottom: '1rem',
            },
            title: {
                fontFamily:   "'Playfair Display', serif",
                fontSize:     '2.2rem',
                lineHeight:   1.25,
                color:        'var(--ink)',
                marginBottom: '1rem',
            },
            metaRow: {
                display:       'flex',
                alignItems:    'center',
                flexWrap:      'wrap',
                gap:           '.5rem',
                fontSize:      '.83rem',
                color:         'var(--ink-3)',
                paddingBottom: '1rem',
                borderBottom:  '1px solid var(--border)',
            },
            metaDot: {
                color: 'var(--border-2)',
            },
            ownerActions: {
                display:   'flex',
                gap:       '.75rem',
                marginTop: '1rem',
                flexWrap:  'wrap',
            },
            bodyCard: {
                background:   'var(--paper)',
                border:       '1px solid var(--border)',
                borderRadius: 'var(--r-lg)',
                padding:      '2.5rem',
                boxShadow:    'var(--shadow)',
            },
            para: {
                fontSize:     '.97rem',
                lineHeight:   1.85,
                color:        'var(--ink-2)',
                marginBottom: '1.25rem',
            },
};

export default PostDetailPage;    