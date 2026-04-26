import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import usePosts from '../../hooks/usePosts'; 
import useAuth from '../../hooks/useAuth';
import PostCard from "../../components/posts/PostCard";
import Loader from '../../components/common/Loader';
import Alert from '../../components/common/Alert';
import Pagination from '../../components/common/Pagination';
import TagBadge from "../../components/common/TagBadge";
import { TAGS, POSTS_PER_PAGE } from '../../utils/constants';
import { formatViews } from '../../utils/formatters';
import ROUTES from "../../routes/routePaths";
import usePageTitle from "../../hooks/usePageTitle";

const HomePage = () => {

  usePageTitle('Home');
  
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { posts, loading, error, loadPosts } = usePosts(); // fetches from postSlice/postService

  const [search,      setSearch]      = useState(''); //title/body search
  const [activeTag,   setActiveTag]   = useState('All');  //reset page on filter
  const [currentPage, setCurrentPage] = useState(1);        

  useEffect(() => { loadPosts(); }, [loadPosts]);       //load on mount      

  useEffect(() => { setCurrentPage(1); }, [search, activeTag]); //Reset page on filter

  const filtered = useMemo(() => {
    return posts.filter((p) => {
      const matchSearch =
        !search ||
        p.title.toLowerCase().includes(search.toLowerCase()) ||  
        p.body.toLowerCase().includes(search.toLowerCase());     

      const matchTag =
        activeTag === 'All' || p.tags?.includes(activeTag);  //filtering (client-side , performant)

      return matchSearch && matchTag;
    });
  }, [posts, search, activeTag]);

  //Pagination
  
  const totalPages = Math.ceil(filtered.length / POSTS_PER_PAGE); 
  const paginated  = filtered.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  );

  //Stats
  
  const totalViews = posts.reduce((acc, p) => acc + (p.views || 0), 0);
  const avgRead    = posts.length
    ? Math.round(posts.reduce((a, p) => a + (p.readTime || 4), 0) / posts.length)
    : 0;

  return (
    <div className="page">

      {/* Header */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.h1}>The Inkwell</h1>
          <p style={styles.sub}>
            Ideas worth reading — stories, science, culture, and more.
          </p>
        </div>
        {isAuthenticated && (
          <button
            className="btn btn-primary"
            onClick={() => navigate(ROUTES.NEW_POST)}
          >
            + Write a post
          </button>
        )}
      </div>

      {/* Stats */}
      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-num">{posts.length}</div>
          <div className="stat-label">Posts</div>
        </div>
        <div className="stat-card">
          <div className="stat-num">{formatViews(totalViews)}</div>
          <div className="stat-label">Total views</div>
        </div>
        <div className="stat-card">
          <div className="stat-num">{TAGS.length}</div>
          <div className="stat-label">Categories</div>
        </div>
        <div className="stat-card">
          <div className="stat-num">{avgRead}m</div>
          <div className="stat-label">Avg read time</div>
        </div>
      </div>

      {/* Search + Tag Filter */}
      <div style={styles.filterBar}>
        <div style={styles.searchWrap}>
          <svg style={styles.searchIcon} width="14" height="14"
            viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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
            <button style={styles.clearBtn} onClick={() => setSearch('')}>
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

      {/* Result count */}
      {!loading && (
        <p style={styles.resultCount}>
          {filtered.length === posts.length
            ? `${posts.length} posts`
            : `${filtered.length} of ${posts.length} posts`}
          {search && <span> matching "<strong>{search}</strong>"</span>}
          {activeTag !== 'All' && (
            <span> in <TagBadge tag={activeTag} /></span>
          )}
        </p>
      )}

      {/* Loader / Error */}
      {loading && <Loader text="Loading posts…" />}
      {!loading && error && <Alert type="error">{error}</Alert>}

      {/* Empty state */}
      {!loading && !error && paginated.length === 0 && (
        <div className="empty-state">
          <div className="icon">📄</div>
          <h3>No posts found</h3>
          <p>Try adjusting your search or selecting a different tag.</p>
          <button
            className="btn btn-outline"
            onClick={() => { setSearch(''); setActiveTag('All'); }}
          >
            Clear filters
          </button>
        </div>
      )}

      {/* Posts grid */}
      {!loading && !error && paginated.length > 0 && (
        <div style={styles.grid}>
          {paginated.map((post) => (
            <PostCard key={post.id} post={post} showActions={false} />
          ))}
        </div>
      )}

      {/* Pagination */}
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
    fontSize:   '2.4rem',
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
    display:      'flex',
    alignItems:   'center',
    gap:          '.35rem',
    flexWrap:     'wrap',
  },
  grid: {
    display:             'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap:                 '1.5rem',
  },
};

export default HomePage;