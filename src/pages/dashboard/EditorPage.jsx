import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import usePosts  from '../../hooks/usePosts';
import useAuth   from '../../hooks/useAuth';
import useForm   from '../../hooks/useForm';
import PostEditor from '../../components/posts/PostEditor';
import Loader     from '../../components/common/Loader';
import Toast from '../../components/common/Toast';
import { postSchema } from '../../utils/validators';
import ROUTES from '../../routes/routePaths';
import usePageTitle from '../../hooks/usePageTitle';

const EditorPage = () => {
    const { id }   = useParams();        
    const navigate = useNavigate();
    const { user } = useAuth();

    const isEditMode = Boolean(id);

    usePageTitle(isEditMode ? 'Edit post' : 'New post');

    const {
        posts,
        selectedPost,
        loading,
        saving,
        error,
        loadPostById,
        addPost,
        editPost,
        clearError,
        clearSuccess,
        clearSelected,
    } = usePosts();

    const [selectedTags, setSelectedTags] = useState([]);
    const [tagError,     setTagError]     = useState('');
    const [localSuccess, setLocalSuccess] = useState('');
    const [localError,   setLocalError]   = useState('');

    const form = useForm({ title: '', body: '' }, postSchema);

    useEffect(() => { 
        clearError();
        clearSuccess();
        if (isEditMode) {
            const cached = posts.find((p) => p.id === Number(id));
            if (cached) {
                form.setAllValues({ title: cached.title, body: cached.body });
                setSelectedTags(cached.tags || []);
            } else {
                loadPostById(id);
            }
        }
        return () => clearSelected();
    }, [id]);

    useEffect(() => {
        if (isEditMode && selectedPost) {
            form.setAllValues({ title: selectedPost.title, body: selectedPost.body });
            setSelectedTags(selectedPost.tags || []);  
        }
    }, [selectedPost]);

    useEffect(() => {
        if (isEditMode && selectedPost && user) {
            if (selectedPost.userId !== user.id) {
                navigate(ROUTES.HOME);
            }
        }
    }, [selectedPost, user]);

    const handleTagToggle = (tag) => {
        setTagError('');
        setSelectedTags((prev) =>
            prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
        );
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLocalError('');

        if (selectedTags.length === 0) {
            setTagError('Please select at least one tag.');
            return;
        }

        const isValid = await form.validate();
        if (!isValid) return;

        const wordCount = form.values.body.trim().split(/\s+/).filter(Boolean).length;
        if (wordCount < 50) {
            setLocalError('Content must be at least 50 words.');
            return;
        }

        const payload = {
            title:      form.values.title.trim(),
            body:       form.values.body.trim(),
            tags:       selectedTags,
            userId:     user.id,
            authorName: user.name,
        };

        if (isEditMode) {
            const existing = selectedPost || posts.find((p) => p.id === Number(id));
            const result = await editPost({ ...existing, ...payload });
            if (result.meta.requestStatus === 'fulfilled') {
                setLocalSuccess('Post updated successfully!');
                setTimeout(() => navigate(ROUTES.DASHBOARD), 1200);
            } else {
                setLocalError(result.payload || 'Failed to update post.');
            }
        } else {
            const result = await addPost(payload);
            if (result.meta.requestStatus === 'fulfilled') {
                setLocalSuccess('Post published!');
                setTimeout(() => navigate(ROUTES.DASHBOARD), 1200);
            } else {
                setLocalError(result.payload || 'Failed to publish post.');
            }
        }
    };

    if (isEditMode && loading && !selectedPost) {
        return (
            <div className="page-md">
                <Loader text="Loading post…" />
            </div>
        );
    }

    return (
        <div className="page-md">

            <button
                className="back-link"
                onClick={() => navigate(ROUTES.DASHBOARD)}
            >
                ← Back to dashboard
            </button>

            <div style={styles.pageHeader}>
                <h1 style={styles.h1}>
                    {isEditMode ? 'Edit post' : 'New post'}
                </h1>
                <p style={styles.sub}>
                    {isEditMode
                        ? 'Update your story below.'
                        : 'Share your ideas with the world.'}
                </p>
            </div>

            <Toast
                message={localSuccess}
                type="success"
                onClose={() => setLocalSuccess('')}
            />
            <Toast
                message={localError || error}
                type="error"
                onClose={() => { setLocalError(''); clearError(); }}
            />

            <form onSubmit={handleSubmit} noValidate>
                <PostEditor
                    values={form.values}
                    errors={form.errors}
                    touched={form.touched}
                    handleChange={form.handleChange}
                    handleBlur={form.handleBlur}
                    setValue={form.setValue}
                    selectedTags={selectedTags}
                    onTagToggle={handleTagToggle}
                    tagError={tagError}
                />

                <div style={styles.actions}>
                    <button
                        type="button"
                        className="btn btn-outline"
                        onClick={() => navigate(ROUTES.DASHBOARD)}
                        disabled={saving}
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={saving}
                    >
                        {saving
                            ? (isEditMode ? 'Saving…'     : 'Publishing…')
                            : (isEditMode ? 'Update post' : 'Publish post')}
                    </button>
                </div>
            </form>

        </div>
    );
};

const styles = {
    pageHeader: {
        marginBottom: '1.75rem',
    },
    h1: {
        fontFamily: "'Playfair Display', serif",
        fontSize:   '2rem',
        color:      'var(--ink)',
    },
    sub: {
        color:     'var(--ink-3)',
        fontSize:  '.88rem',
        marginTop: '.25rem',
    },
    actions: {
        display:        'flex',
        gap:            '.75rem',
        justifyContent: 'flex-end',
        marginTop:      '1.5rem',
        paddingTop:     '1.25rem',
        borderTop:      '1px solid var(--border)',
    },
};

export default EditorPage;