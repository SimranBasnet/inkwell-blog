   
    import { useRef } from 'react';
    import { TAGS } from '../../utils/constants';
    import { calcReadTime } from '../../utils/formatters';

    //  Toolbar button definition 
    const TOOLBAR = [
    { label: 'B',    title: 'Bold',       before: '**',  after: '**'  },
    { label: 'I',    title: 'Italic',     before: '_',   after: '_'   },
    { label: 'H2',   title: 'Heading 2',  before: '## ', after: ''    },
    { label: 'H3',   title: 'Heading 3',  before: '### ',after: ''    },
    { label: '• List',title: 'List item', before: '\n- ',after: ''    },
    { label: '❝',    title: 'Blockquote', before: '\n> ',after: ''    },
    { label: '</>',  title: 'Inline code',before: '`',   after: '`'   },
    { label: '---',  title: 'Divider',    before: '\n---\n',after: '' },
    ];

    const PostEditor = ({
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    setValue,
    selectedTags,
    onTagToggle,
    }) => {
    const textareaRef = useRef(null);

    // Insert markdown formatting around selected text
    const insertFormat = (before, after = '') => {
        const ta    = textareaRef.current;
        if (!ta) return;
        const start = ta.selectionStart;
        const end   = ta.selectionEnd;
        const sel   = values.body.substring(start, end);
        const newText =
        values.body.substring(0, start) +
        before +
        (sel || 'text') +
        after +
        values.body.substring(end);
        setValue('body', newText);
        setTimeout(() => {
        ta.focus();
        ta.setSelectionRange(
            start + before.length,
            end   + before.length + (sel ? 0 : 4)
        );
        }, 0);
    };

    const wordCount  = values.body.trim().split(/\s+/).filter(Boolean).length;
    const charCount  = values.body.length;
    const readTime   = calcReadTime(values.body);

    return (
        <div style={styles.editorCard}>

        {/*Title*/}
        <div className="form-group">
            <label>Post title</label>
            <input
            type="text"
            name="title"
            value={values.title}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="An intriguing title…"
            style={{ fontSize: '1.05rem' }}
            maxLength={120}
            />
            {touched.title && errors.title && (
            <div className="error">{errors.title}</div>
            )}
            <div style={styles.charHint}>
            {values.title.length} / 120
            </div>
        </div>

        {/*  Tag Selector */}
        <div className="form-group">
            <label>
            Tags{' '}
            <span style={{ fontWeight: 400, textTransform: 'none', letterSpacing: 0 }}>
                (select at least one)
            </span>
            </label>
            <div style={styles.tagRow}>
            {TAGS.map((tag) => {
                const active = selectedTags.includes(tag);
                return (
                <button
                    key={tag}
                    type="button"
                    style={{
                    ...styles.tagPill,
                    ...(active ? styles.tagPillActive : {}),
                    }}
                    onClick={() => onTagToggle(tag)}
                >
                    {active && <span style={{ marginRight: 4 }}>✓</span>}
                    {tag}
                </button>
                );
            })}
            </div>
            {selectedTags.length === 0 && touched.title && (
            <div className="error">Please select at least one tag</div>
            )}
        </div>

        {/* Rich Text Toolbar */}
        <div className="form-group">
            <label>Content</label>
            <div style={styles.toolbar}>
            {TOOLBAR.map(({ label, title, before, after }) => (
                <button
                key={label}
                type="button"
                style={styles.toolbarBtn}
                title={title}
                onClick={() => insertFormat(before, after)}
                >
                {label}
                </button>
            ))}
            <span style={styles.toolbarDivider} />
            <button
                type="button"
                style={styles.toolbarBtn}
                title="Clear all"
                onClick={() => setValue('body', '')}
            >
                Clear
            </button>
            </div>

            <textarea
            ref={textareaRef}
            name="body"
            value={values.body}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder={
                'Start writing your post here…\n\n' +
                'Use the toolbar above to format text.\n' +
                '**bold**  _italic_  ## Heading'
            }
            style={styles.textarea}
            />

            {/* Live stats bar */}
            <div style={styles.statsBar}>
            <span>{charCount} chars</span>
            <span style={styles.statsDot}>·</span>
            <span>{wordCount} words</span>
            <span style={styles.statsDot}>·</span>
            <span>~{readTime} min read</span>
            </div>

            {touched.body && errors.body && (
            <div className="error">{errors.body}</div>
            )}
        </div>

        </div>
    );
    };

    const styles = {
    editorCard: {
        background:   'var(--paper)',
        border:       '1px solid var(--border)',
        borderRadius: 'var(--r-lg)',
        padding:      '2rem',
        boxShadow:    'var(--shadow)',
    },
    charHint: {
        fontSize:  '.75rem',
        color:     'var(--ink-3)',
        textAlign: 'right',
        marginTop: '.25rem',
    },
    tagRow: {
        display:  'flex',
        flexWrap: 'wrap',
        gap:      '.4rem',
    },
    tagPill: {
        padding:      '.35rem .85rem',
        borderRadius: 20,
        border:       '1.5px solid var(--border)',
        background:   'var(--paper)',
        color:        'var(--ink-2)',
        fontSize:     '.82rem',
        fontWeight:   500,
        cursor:       'pointer',
        transition:   'all .2s',
        fontFamily:   "'DM Sans', sans-serif",
        display:      'flex',
        alignItems:   'center',
    },
    tagPillActive: {
        background:  'var(--ink)',
        color:       '#fff',
        borderColor: 'var(--ink)',
    },
    toolbar: {
        display:      'flex',
        flexWrap:     'wrap',
        gap:          '.3rem',
        padding:      '.6rem',
        background:   'var(--paper-2)',
        borderRadius: 'var(--r) var(--r) 0 0',
        border:       '1.5px solid var(--border)',
        borderBottom: 'none',
        alignItems:   'center',
    },
    toolbarBtn: {
        background:   'none',
        border:       '1px solid transparent',
        padding:      '.3rem .6rem',
        borderRadius: 5,
        cursor:       'pointer',
        fontSize:     '.82rem',
        fontWeight:   600,
        color:        'var(--ink-2)',
        fontFamily:   "'DM Sans', sans-serif",
        transition:   'all .15s',
    },
    toolbarDivider: {
        width:      1,
        height:     20,
        background: 'var(--border)',
        margin:     '0 .2rem',
    },
    textarea: {
        width:        '100%',
        padding:      '.85rem',
        border:       '1.5px solid var(--border)',
        borderTop:    'none',
        borderRadius: '0 0 var(--r) var(--r)',
        background:   'var(--paper)',
        color:        'var(--ink)',
        fontSize:     '.93rem',
        fontFamily:   "'DM Sans', sans-serif",
        minHeight:    280,
        resize:       'vertical',
        lineHeight:   1.7,
        outline:      'none',
        boxSizing:    'border-box',
    },
    statsBar: {
        display:    'flex',
        gap:        '.3rem',
        fontSize:   '.75rem',
        color:      'var(--ink-3)',
        marginTop:  '.35rem',
        justifyContent: 'flex-end',
    },
    statsDot: {
        color: 'var(--border-2)',
    },
    };

    export default PostEditor;