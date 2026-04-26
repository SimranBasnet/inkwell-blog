import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
  createPostAPI,
  deletePostAPI,
  getPostAPI,
  getPostByIdAPI,
  updatePostAPI,
} from '../../services/postService';
import { incrementViewsAPI } from "../../services/postService";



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
      return await createPostAPI(postData);   
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const updatePost = createAsyncThunk(
  'posts/updatePost',
  async (postData, { rejectWithValue }) => {
    try {
      return await updatePostAPI(postData); 
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const incrementViews = createAsyncThunk(
  'posts/incrementViews',
    async (id, { rejectWithValue }) => {
  try {
    const updatedPost = await incrementViewsAPI(id);
    return updatedPost;
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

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



const postsSlice = createSlice({
  name: 'posts',
  initialState: {
    posts:        [],
    selectedPost: null,
    loading:      false,
    saving:       false,
    error:        null,
    successMsg:   null, 
  },

  reducers: { 
    clearPostError:    (state) => { state.error        = null; },
    clearSuccessMsg:   (state) => { state.successMsg   = null; }, 
    clearSelectedPost: (state) => { state.selectedPost = null; }, 
  },

  extraReducers: (builder) => {

    //fetch post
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
        state.error   = action.payload; 
      });

    //fetch post by id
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
        state.error   = action.payload; 
      });

    //createpost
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

    // update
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

    // DELETE 
    builder
      .addCase(deletePost.pending, (state) => {      
        state.loading = true;
        state.error   = null;
      })
      .addCase(deletePost.fulfilled, (state, action) => { 
        state.loading    = false;
        state.posts      = state.posts.filter((p) => p.id !== action.payload);
        state.successMsg = 'Post deleted successfully';
      })
  
      .addCase(deletePost.rejected, (state, action) => {
        state.loading = false;
        state.error   = action.payload;
      });

    builder
          .addCase(incrementViews.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(incrementViews.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload) {
          state.selectedPost = action.payload;
          state.posts = state.posts.map(p => p.id === action.payload.id ? action.payload : p);
        }
      })
      .addCase(incrementViews.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const {
  clearPostError,
  clearSuccessMsg,
  clearSelectedPost,
} = postsSlice.actions;

export default postsSlice.reducer;
