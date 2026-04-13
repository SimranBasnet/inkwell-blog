// src/features/posts/postsSlice.js
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
  createPostAPI,
  deletePostAPI,
  getPostAPI,
  getPostByIdAPI,
  updatePostAPI,
} from '../../services/postService';

// ─── THUNKS ────────────────────────────────────────────────────────────────

export const fetchPosts = createAsyncThunk(
  'posts/fetchPosts',
  async (_, { rejectWithValue }) => {
    try {
      return await getPostAPI();
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchPostById = createAsyncThunk(
  'posts/fetchPostById',
  async (id, { rejectWithValue }) => {
    try {
      return await getPostByIdAPI(id);
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const createPost = createAsyncThunk(
  'posts/createPost',
  async (postData, { rejectWithValue }) => {
    try {
      return await createPostAPI(postData); // ✅ was: createPostAPI(id)
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const updatePost = createAsyncThunk(
  'posts/updatePost',
  async (postData, { rejectWithValue }) => {
    try {
      return await updatePostAPI(postData); // ✅ was: updatePostAPI(id)
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const deletePost = createAsyncThunk(
  'posts/deletePost',
  async (id, { rejectWithValue }) => {
    try {
      await deletePostAPI(id);
      return id;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

// ─── SLICE ─────────────────────────────────────────────────────────────────

const postsSlice = createSlice({
  name: 'posts',
  initialState: {
    posts:        [],
    selectedPost: null,
    loading:      false,
    saving:       false,
    error:        null,
    successMsg:   null, // ✅ was: sucessMsg (typo)
  },

  reducers: { // ✅ was: reducer (missing s)
    clearPostError:    (state) => { state.error        = null; },
    clearSuccessMsg:   (state) => { state.successMsg   = null; }, // ✅ was: missing = null
    clearSelectedPost: (state) => { state.selectedPost = null; }, // ✅ was: missing = null
  },

  extraReducers: (builder) => {

    // ── FETCH ALL ──
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true;
        state.error   = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.posts   = action.payload;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.loading = false;
        state.error   = action.payload; // ✅ was: state.posts = action.payload
      });

    // ── FETCH ONE ──
    builder
      .addCase(fetchPostById.pending, (state) => {
        state.loading      = true;
        state.selectedPost = null;
        state.error        = null;
      })
      .addCase(fetchPostById.fulfilled, (state, action) => {
        state.loading      = false;
        state.selectedPost = action.payload;
      })
      .addCase(fetchPostById.rejected, (state, action) => {
        state.loading = false;
        state.error   = action.payload; // ✅ was: state.selectedPost = action.payload
      });

    // ── CREATE ──
    builder
      .addCase(createPost.pending, (state) => {
        state.saving = true;
        state.error  = null;
      })
      .addCase(createPost.fulfilled, (state, action) => {
        state.saving     = false;
        state.posts      = [action.payload, ...state.posts];
        state.successMsg = 'Post published successfully';
      })
      .addCase(createPost.rejected, (state, action) => {
        state.saving = false;
        state.error  = action.payload;
      });

    // ── UPDATE ──
    builder
      .addCase(updatePost.pending, (state) => {
        state.saving = true;
        state.error  = null;
      })
      .addCase(updatePost.fulfilled, (state, action) => {
        state.saving = false;
        state.posts  = state.posts.map((p) =>
          p.id === action.payload.id ? action.payload : p
        );
        state.successMsg = 'Post updated successfully';
      })
      .addCase(updatePost.rejected, (state, action) => {
        state.saving = false;
        state.error  = action.payload;
      });

    // ── DELETE ──
    builder
      .addCase(deletePost.pending, (state) => {       // ✅ was: deletePost (no .pending)
        state.loading = true;
        state.error   = null;
      })
      .addCase(deletePost.fulfilled, (state, action) => { // ✅ was: deletePost (no .fulfilled)
        state.loading    = false;
        state.posts      = state.posts.filter((p) => p.id !== action.payload);
        state.successMsg = 'Post deleted successfully';
      })
      .addCase(deletePost.rejected, (state, action) => {  // ✅ was: deletePost (no .rejected)
        state.loading = false;
        state.error   = action.payload;
      });
  },
});

export const {
  clearPostError,
  clearSuccessMsg,
  clearSelectedPost,
} = postsSlice.actions;

export default postsSlice.reducer;