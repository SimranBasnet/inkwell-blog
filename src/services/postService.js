const STORAGE_KEY = "inkwell-posts-v1";

const SEED_POSTS = [
  {
    id: 1, userId: 3, authorName: 'Krishna',
    title: 'The Future of Quantum Computing',
    body: 'Quantum computing stands at the precipice of a revolution. Unlike classical computers that process bits as 0 or 1, quantum computers leverage superposition and entanglement to process multiple states simultaneously.\n\nThis allows quantum machines to tackle problems that would take classical computers millions of years to solve — in mere seconds.',
    tags: ['Tech', 'Science'], createdAt: '2026-03-12', views: 0, readTime: 6,
  },
  {
    id: 2, userId: 4, authorName: 'Aarohan',
    title: 'Slow Travel: Finding Depth Over Distance',     
    body: 'The travel industry has long glorified the whirlwind tour — a dozen cities in ten days, a selfie at every monument. But a growing movement of slow travelers is pushing back.\n\nWhen you spend three weeks in a single city rather than three days, something remarkable happens: the ordinary reveals its extraordinary nature.',
    tags: ['Travel', 'Life'], createdAt: '2026-02-28', views: 0, readTime: 4,
  },
  {
    id: 3, userId: 5, authorName: 'Aavu',
    title: 'The Neuroscience of Habit Formation',
    body: 'Every habit follows the same neurological loop: cue, routine, reward. Understanding this loop is the key to changing behavior at the most fundamental level.\n\nThe basal ganglia plays a crucial role in habit formation. When you repeat a behavior consistently, neural pathways strengthen, making the behavior increasingly automatic.',
    tags: ['Science', 'Health'], createdAt: '2026-02-14', views: 0, readTime: 8,
  },
  {
    id: 4, userId: 5, authorName: 'Aavu',
    title: 'Minimalism as a Design Philosophy',
    body: 'Good design is not about addition — it is about subtraction. The art of knowing what to leave out is perhaps the most important skill a designer can develop.\n\nApple understood this before most. Every element that survives the editing process must justify its existence.',
    tags: ['Tech', 'Culture'], createdAt: '2026-01-20', views: 0, readTime: 5,
  },
  {
    id: 5, userId: 3, authorName: 'Krishna',
    title: 'Urban Farming: Growing Cities from Within',
    body: 'Rooftop gardens, vertical farms, community plots — cities around the world are reimagining their relationship with food production.\n\nThe benefits extend beyond fresh produce. Green spaces regulate temperature, improve air quality, and create community anchors in neighborhoods that feel disconnected.',
    tags: ['Life', 'Health'], createdAt: '2025-12-30', views: 0, readTime: 4,
  },
  {
    id: 6, userId: 4, authorName: 'Aarohan',
    title: 'The Renaissance of Analog in a Digital Age',
    body: 'Vinyl records are outselling CDs. Film photography is experiencing a revival among Gen Z. Fountain pens appear in boardrooms.\n\nPsychologists point to a concept called "friction benefit" — the idea that difficulty and imperfection in a process can enhance meaning and satisfaction.',
    tags: ['Culture', 'Life'], createdAt: '2025-12-05', views: 0, readTime: 5,
  },
];

let localPosts = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
if (!localPosts || localPosts.length === 0) {
  localPosts = [...SEED_POSTS];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(localPosts));
}

//localStorage
const savePosts = () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(localPosts));
};

//add schema Validation
const validatePostData = (postData) => {
  const errors = [];
  if (!postData.title?.trim()) errors.push('Title required');
  if (!postData.body?.trim()) errors.push('Body required');
  if (postData.body.split(' ').length < 50) errors.push('Body too short (min 50 words)');
  if (!Array.isArray(postData.tags) || postData.tags.length === 0 || postData.tags.length > 5) {
    errors.push('1-5 tags required');
  }
  return errors;
};

export const getPostAPI = async () => {
  await new Promise(r => setTimeout(r, 600));
  return [...localPosts];
};

export const getPostByIdAPI = async (id) => {
  await new Promise(r => setTimeout(r, 300));
  const post = localPosts.find(p => p.id === Number(id));
  return post ? { ...post } : null;
};
 
//get 
export const getPostsByUserAPI = async (userId) => {
  await new Promise(r => setTimeout(r, 400));
  const posts = localPosts.filter(p => p.userId === Number(userId));
  return posts;
};

export const createPostAPI = async (postData) => {
  await new Promise(r => setTimeout(r, 500));
  
  const errors = validatePostData(postData);
  if (errors.length) {
    throw new Error(`Validation failed: ${errors.join(', ')}`);
  }
  
  const newPost = {
    ...postData,
    id: Date.now(),
    createdAt: new Date().toISOString().split('T')[0],
    views: 0,
    readTime: Math.max(1, Math.ceil(postData.body.split(' ').length / 200)),
  };

  localPosts = [newPost, ...localPosts];
  savePosts();
  return { ...newPost };
};

export const updatePostAPI = async (postData) => {
  await new Promise(r => setTimeout(r, 500));
  
  const errors = validatePostData(postData);
  if (errors.length) {
    throw new Error(`Validation failed: ${errors.join(', ')}`);
  }
  
  localPosts = localPosts.map(p =>
    p.id === Number(postData.id)
      ? { ...p, ...postData, readTime: Math.max(1, Math.ceil(postData.body.split(' ').length / 200)) }
      : p
  );
  savePosts();
  return { ...localPosts.find(p => p.id === Number(postData.id)) };
};

export const incrementViewsAPI = async (id) => {
  await new Promise(r => setTimeout(r, 200));
  const postIndex = localPosts.findIndex(p => p.id === Number(id));
  if (postIndex === -1) return null;
  
   localPosts[postIndex] = {
    ...localPosts[postIndex],
    views: (localPosts[postIndex].views || 0) + 1,
  };

  savePosts();
  return {...localPosts[postIndex]};
};

export const deletePostAPI = async (id) => {
  await new Promise(r => setTimeout(r, 300));
  const postIndex = localPosts.findIndex(p => p.id === Number(id));
  if (postIndex === -1) return false;
  
  localPosts.splice(postIndex, 1);
  savePosts();
  return true;
};

//add searchAPI
export const searchPostsAPI = async ({ query = '', tags = [], userId, minReadTime, sortBy = 'createdAt', sortOrder = 'desc' }) => {
  await new Promise(r => setTimeout(r, 400));
  
  let results = localPosts.filter(post => {
    const matchesQuery = !query || 
      post.title.toLowerCase().includes(query.toLowerCase()) ||
      post.body.toLowerCase().includes(query.toLowerCase()) ||
      post.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()));
    
    const matchesTags = !tags.length || tags.every(tag => post.tags.includes(tag));
    const matchesUser = !userId || post.userId === Number(userId);
    const matchesReadTime = !minReadTime || post.readTime >= minReadTime;
    
    return matchesQuery && matchesTags && matchesUser && matchesReadTime;
  });

  // Sort
  results.sort((a, b) => {
    let aVal = a[sortBy], bVal = b[sortBy];
    if (sortBy === 'createdAt') {
      aVal = new Date(aVal); bVal = new Date(bVal);
    }
    return sortOrder === 'desc' ? bVal - aVal : aVal - bVal;
  });

  return results;
};

// add Pagination 

export const getPostsPaginatedAPI = async ({ page = 1, limit = 10, ...filters }) => {
  await new Promise(r => setTimeout(r, 500));
  const allPosts = await searchPostsAPI(filters);
  const total = allPosts.length;
  const posts = allPosts.slice((page - 1) * limit, page * limit);
  return {
    posts,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit)
  };
};
