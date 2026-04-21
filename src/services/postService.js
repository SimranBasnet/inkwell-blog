

const  SEED_POST = [
     {
    id: 1, userId: 2, authorName: 'Krishna',
    title: 'The Future of Quantum Computing',
    body:  'Quantum computing stands at the precipice of a revolution. Unlike classical computers that process bits as 0 or 1, quantum computers leverage superposition and entanglement to process multiple states simultaneously.\n\nThis allows quantum machines to tackle problems that would take classical computers millions of years to solve — in mere seconds.',
    tags: ['Tech', 'Science'], createdAt: '2026-03-12', views: 0, readTime: 6,
  },
  {
    id: 2, userId: 2, authorName: 'Krishna',
    title: 'Slow Travel: Finding Depth Over Distance',     
    body:  'The travel industry has long glorified the whirlwind tour — a dozen cities in ten days, a selfie at every monument. But a growing movement of slow travelers is pushing back.\n\nWhen you spend three weeks in a single city rather than three days, something remarkable happens: the ordinary reveals its extraordinary nature.',
    tags: ['Travel', 'Life'], createdAt: '2026-02-28', views: 0, readTime: 4,
  },
  {
    id: 3, userId: 2, authorName: 'Krishna',
    title: 'The Neuroscience of Habit Formation',
    body:  'Every habit follows the same neurological loop: cue, routine, reward. Understanding this loop is the key to changing behavior at the most fundamental level.\n\nThe basal ganglia plays a crucial role in habit formation. When you repeat a behavior consistently, neural pathways strengthen, making the behavior increasingly automatic.',
    tags: ['Science', 'Health'], createdAt: '2026-02-14', views: 0, readTime: 8,
  },
  {
    id: 4, userId: 2, authorName: 'Krishna',
    title: 'Minimalism as a Design Philosophy',
    body:  'Good design is not about addition — it is about subtraction. The art of knowing what to leave out is perhaps the most important skill a designer can develop.\n\nApple understood this before most. Every element that survives the editing process must justify its existence.',
    tags: ['Tech', 'Culture'], createdAt: '2026-01-20', views: 0, readTime: 5,
  },
  {
    id: 5, userId: 2, authorName: 'Krishna',
    title: 'Urban Farming: Growing Cities from Within',
    body:  'Rooftop gardens, vertical farms, community plots — cities around the world are reimagining their relationship with food production.\n\nThe benefits extend beyond fresh produce. Green spaces regulate temperature, improve air quality, and create community anchors in neighborhoods that feel disconnected.',
    tags: ['Life', 'Health'], createdAt: '2025-12-30', views: 0, readTime: 4,
  },
  {
    id: 6, userId: 2,authorName: 'Krishna',
    title: 'The Renaissance of Analog in a Digital Age',
    body:  'Vinyl records are outselling CDs. Film photography is experiencing a revival among Gen Z. Fountain pens appear in boardrooms.\n\nPsychologists point to a concept called "friction benefit" — the idea that difficulty and imperfection in a process can enhance meaning and satisfaction.',
    tags: ['Culture', 'Life'], createdAt: '2025-12-05', views: 0, readTime: 5,
  },
];

let localPosts =  [...SEED_POST];

export  const getPostAPI = async () => {
    await new Promise ((r)  => setTimeout (r,600));
    return [...localPosts]
};

export const getPostByIdAPI = async (id) => {
    await new Promise ((r) => setTimeout(r,300));
    const post = localPosts.find((p) => p.id === Number(id));
    return { ...post };
};

export const createPostAPI = async (postData) => {
    await new Promise ((r) => setTimeout(r,500));
    const newPost = {
        ...postData,
        id: Date.now(),
        createdAt : new Date().toISOString().split('T')[0],
        views: 0,
        readTime: Math.max(1, Math.ceil(postData.body.split(' ').length / 200)),
    };

    localPosts = [newPost, ...localPosts];
    return { ...newPost };
};

export const updatePostAPI = async (postData) => {
    await new Promise((r) => setTimeout(r, 500));
    localPosts = localPosts.map((p) =>
    p.id === postData.id
        ? { ...p, ...postData, readTime: Math.max(1, Math.ceil(postData.body.split(' ').length / 200)) }
        : p
    );
    return { ...localPosts.find((p) => p.id === postData.id) };
};

export const incrementViewsAPI = async (id) => {
    await new Promise((r) => setTimeout(r, 200));
    const post = localPosts.find((p) => p.id === Number(id));
    if (!post) return null;
    const updatedPost = { ...post, views: (post.views || 0) + 1 };
    localPosts = localPosts.map((p) => p.id === Number(id) ? updatedPost : p);
    return { ...updatedPost };
};

export const deletePostAPI = async (id) => {
    await new Promise((r) => setTimeout(r, 300));
    localPosts = localPosts.filter((p) => p.id !== Number(id));
    return true;
};
   