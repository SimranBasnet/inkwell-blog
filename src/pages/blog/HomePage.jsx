import { useEffect } from "react";
import usePosts from "../../hooks/usePosts";
import Alert from '../../components/common/Alert';
import Loader from '../../components/common/Loader';

const HomePage = () => {
    const {posts , loading , error , loadPosts } = usePosts();

    useEffect (() => {
        loadPosts();
    }, []);

    if (loading) return <div className="page" text = "laoding posts ..."></div>
    if (error) return <div className="page">
        <alert type = "error"> {error}</alert>
    </div>

    return (
        <div className="page">
            <h1 style={{ fontFamily: 'Playfair Display, serif', marginBottom: '1rem' }}>
                The Inkwell
            </h1>
            <p style={{ color: 'var(--ink-3)', marginBottom: '2rem' }}>
                {posts.length} posts loaded — UI coming Day 5.
            </p>
            {posts.map((p) => (
                <div key={p.id} style={{ padding: '.75rem 0', borderBottom: '1px solid var(--border)' }}>
                    <strong>{p.title}</strong>
                        <span style={{ color: 'var(--ink-3)', fontSize: '.82rem', marginLeft: '1rem' }}>
                            {p.tags.join(', ')}
                        </span>
                </div>
            ))}
        </div>
    );
};

export default HomePage;
