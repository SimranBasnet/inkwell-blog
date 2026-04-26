import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import usePosts from "../../hooks/usePosts";
import { POSTS_PER_PAGE , TAGS} from "../../utils/constants";
import PostCard from '../../components/posts/PostCard';
import Loader from '../../components/common/Loader'
import Toast from "../../components/common/Toast";
import Pagination from '../../components/common/Pagination';
import DeleteModal from '../../components/common/DeleteModal';
import { formatViews } from "../../utils/formatters";
import ROUTES from "../../routes/routePaths";
import usePageTitle from "../../hooks/usePageTitle";

const DashboardPage = () => {
usePageTitle('Dashboard');

    const navigate = useNavigate();
    const {user} = useAuth();
    const {
        posts,
        loading,
        error,
        successMsg,
        loadPosts,
        removePost,
        clearError,
        clearSuccess,
    } = usePosts();

const [tab, setTab] = useState('mine');
    const [search, setSearch] = useState('');
    const [activeTag, setActiveTag] = useState('All')
    const [currentPage, setCurrentPage] = useState(1)

    const [deleteTarget , setDeleteTarget] = useState(null);
    const [deleting , setDeleting ] = useState(false);

    useEffect(() => {
        loadPosts();                                                                   //mount
        clearError();                                                                  // cleanup
        return () => clearSuccess();
    } , []);

    useEffect(() => {setCurrentPage(1);}, [tab, search , activeTag]);                 //Tab/filter :reset

    useEffect(() => {
        if (successMsg) {                                                             //Autoclear 3s
            const t = setTimeout(clearSuccess , 3000);
            return() => clearTimeout(t);
        }
    }, [successMsg]);

   //derived data

    const myPosts = useMemo(() => 
        posts.filter((p) => p.userId === Number(user?.id)),
        [posts,user]
    );

    const basePosts = tab === 'mine' ? myPosts : posts;

    const filtered = useMemo (() =>
        basePosts.filter((p) =>{
            const matchSearch =
                !search || p.title.toLowerCase().includes(search.toLowerCase());
            const matchTag = 
                activeTag === 'All' || p.tags?.includes(activeTag);
            return matchSearch && matchTag;
        }),
        [basePosts, search ,activeTag]
    );

    const totalPages = useMemo (
        () => Math.ceil(filtered.length / POSTS_PER_PAGE),
        [filtered]
    );

    const paginated = useMemo (
        () => filtered.slice (
        (currentPage - 1) * POSTS_PER_PAGE,
        currentPage * POSTS_PER_PAGE
    ),
    [filtered, currentPage]
    );

    const myViews = useMemo(() =>                                                       //avg views/posts
        myPosts.reduce((acc , p) => acc + (p.views || 0) , 0),
        [myPosts]
    );

   //delete flow

    const handleDeleteConfirm = async ()  => {
        if (!deleteTarget) return;
        setDeleting (true);
        await removePost(deleteTarget.id);
        setDeleting(false);
        setDeleteTarget(null);
    };

    return (
            <div className="page">

        {/* Delete modal */}
        {deleteTarget && (
            <DeleteModal
            post={deleteTarget}
            onConfirm={handleDeleteConfirm}
            onCancel={() => setDeleteTarget(null)}
            />
        )}

        {/*Page Header*/}
        <div style={styles.header}>
            <div>
                <h1 style={styles.h1}>Dashboard</h1>
                <p style={styles.sub}>
                    Welcome back, <strong>{user?.name}</strong>.
                    Manage your posts below.
                </p>
            </div>

            <button
            className="btn btn-primary"
            onClick={() => navigate(ROUTES.NEW_POST)}
            >
                + Write a post
            </button>
        </div>

        {/*Stats Row*/}
        <div className="stats-row">
            <div className="stat-card">
                <div className="stat-num">{myPosts.length}</div>
                <div className="stat-label">Your posts</div>
            </div>

            <div className="stat-card">
                <div className="stat-num">{formatViews(myViews)}</div>
                <div className="stat-label">Your views</div>
            </div>

            <div className="stat-card">
                <div className="stat-num">{posts.length}</div>
                <div className="stat-label">All posts</div>
            </div>

            <div className="stat-card">
                <div className="stat-num">
                    {myPosts.length > 0
                    ? Math.round(myViews / myPosts.length).toLocaleString()
                    : 0}
                </div>
                <div className="stat-label">Avg views / post</div>
            </div>
        </div>

        {/*Alerts*/}
        <Toast 
            message = {successMsg}
            type = "success"
            onClose = {clearSuccess}
        />

        {/*Tabs*/}
        <div className="tabs">
            <button
            className={`tab ${tab === 'mine' ? 'active' : ''}`}
            onClick={() => setTab('mine')}
            >
                My posts ({myPosts.length})
            </button>

            <button
            className={`tab ${tab === 'all' ? 'active' : ''}`}
            onClick={() => setTab('all')}
            >
                All posts ({posts.length})
            </button>
        </div>

        {/*Search + Tag Filter */}
        <div style={styles.filterBar}>
            <div style={styles.searchWrap}>
                <svg
                    style={styles.searchIcon}
                    width="14" height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                >
                    <circle cx="11" cy="11" r="8"/>
                    <path d="m21 21-4.35-4.35"/>
                </svg>

                <input
                style={styles.searchInput}
                placeholder="Search posts…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                />
                {search && (
                    <button
                    style={styles.clearBtn}
                    onClick={() => setSearch('')}
                    >
                        ✕
                    </button>
                    )}
            </div>

            <div style={styles.tagRow}>
                {['All', ...TAGS].map((tag) => (
                    <button
                    key={tag}
                    style={{
                        ...styles.tagPill,
                        ...(activeTag === tag ? styles.tagPillActive : {}),
                    }}
                    onClick={() => setActiveTag(tag)}
                    >
                        {tag}
                    </button>
                ))}
            </div>
        </div>

        {/*Results count*/}
        {!loading && (
            <p style={styles.resultCount}>
                Showing {filtered.length} post{filtered.length !== 1 ? 's' : ''}
                {activeTag !== 'All' && ` tagged"${activeTag}"`}
                {search && ` matching "${search}"`}
            </p>
        )}

        {/* States*/}
        {loading && <Loader text="Loading posts…" />}

        {/*Empty State*/}
        {!loading && !error && paginated.length === 0 && (
            <div className="empty-state">
                <div className="icon">✍</div>
                <h3>
                    {tab === 'mine' && myPosts.length === 0
                    ? 'No posts yet'
                    : 'No matching posts'}
                </h3>
                <p>
                    {tab === 'mine' && myPosts.length === 0
                    ? "You haven't written anything yet."
                    : 'Try a different search or tag filter.'}
                </p>

                {tab === 'mine' && myPosts.length === 0 ? (
                    <button
                    className="btn btn-primary"
                    onClick={() => navigate(ROUTES.NEW_POST)}
                    >
                        Write your first post
                    </button>
                ) : (
                    <button
                    className="btn btn-outline"
                    onClick={() => { setSearch(''); setActiveTag('All'); }}
                    >
                        Clear filters
                    </button>
                )}
            </div>
        )}

        {/*Posts Grid */}
        {!loading && !error && paginated.length > 0 && (
            <div style={styles.grid}>
                {paginated.map((post) => (
                    <PostCard
                    key={post.id}
                    post={post}
                    currentUser={user}
                    showActions={true}
                    onEdit={(p) =>
                        navigate(ROUTES.EDIT_POST.replace(':id', p.id))
                    }
                    onDelete={(p) => setDeleteTarget(p)}
                    />
                ))}
            </div>
        )}

        {/*Pagination*/}
        <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
        />

        </div>
    );
};

const styles = {
        header: {
            display:        'flex',
            alignItems:     'flex-start',
            justifyContent: 'space-between',
            marginBottom:   '2rem',
            flexWrap:       'wrap',
            gap:            '1rem',
        },
        h1: {
            fontFamily: "'Playfair Display', serif",
            fontSize:   '2.2rem',
            color:      'var(--ink)',
        },
        sub: {
            color:     'var(--ink-3)',
            fontSize:  '.9rem',
            marginTop: '.25rem',
        },
        filterBar: {
            display:      'flex',
            gap:          '.75rem',
            marginBottom: '1rem',
            flexWrap:     'wrap',
            alignItems:   'flex-start',
        },
        searchWrap: {
            flex:     1,
            minWidth: 200,
            position: 'relative',
        },
        searchIcon: {
            position:  'absolute',
            left:      '.75rem',
            top:       '50%',
            transform: 'translateY(-50%)',
            opacity:   .4,
            color:     'var(--ink)',
        },
        searchInput: {
            width:        '100%',
            padding:      '.6rem .85rem .6rem 2.3rem',
            border:       '1.5px solid var(--border)',
            borderRadius: 'var(--r)',
            background:   'var(--paper)',
            color:        'var(--ink)',
            fontSize:     '.9rem',
            fontFamily:   "'DM Sans', sans-serif",
            outline:      'none',
            transition:   'border-color .2s',
            boxSizing:    'border-box',
        },
        clearBtn: {
            position:   'absolute',
            right:      '.6rem',
            top:        '50%',
            transform:  'translateY(-50%)',
            background: 'none',
            border:     'none',
            color:      'var(--ink-3)',
            cursor:     'pointer',
            fontSize:   '.85rem',
            padding:    '.2rem',
        },
        tagRow: {
            display:    'flex',
            flexWrap:   'wrap',
            gap:        '.4rem',
            alignItems: 'center',
        },
        tagPill: {
            padding:      '.3rem .75rem',
            borderRadius: 20,
            border:       '1.5px solid var(--border)',
            background:   'var(--paper)',
            color:        'var(--ink-2)',
            fontSize:     '.78rem',
            fontWeight:   500,
            cursor:       'pointer',
            transition:   'all .2s',
            fontFamily:   "'DM Sans', sans-serif",
        },
        tagPillActive: {
            background:  'var(--ink)',
            color:       '#fff',
            borderColor: 'var(--ink)',
        },
        resultCount: {
            fontSize:     '.82rem',
            color:        'var(--ink-3)',
            marginBottom: '1.25rem',
        },
        grid: {
            display:             'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap:                 '1.5rem',
        },
        };

        export default DashboardPage;