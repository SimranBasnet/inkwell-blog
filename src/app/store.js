import { configureStore} from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import postsReducer from '../features/posts/postsSlice';

const store = configureStore ({  // defines a root reducer object combining slice into state shape
    reducer: {
        auth: authReducer,
        posts: postsReducer,    // manage posts stete (CRUD operations)
    },   
});

export default store;