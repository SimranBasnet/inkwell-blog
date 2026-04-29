import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';               //async action handling(pending/fulfilled/rejected)
import { TOKEN_KEY, USER_KEY } from '../../utils/constants';                    //localStorage key constants from project utilities

// HELPERS 
const loadFromStorage = () => {                                           //retrives persisted auth state on app initialization. safely handles JSON.parse errors
  try {
    const token = localStorage.getItem(TOKEN_KEY);
    const user  = JSON.parse(localStorage.getItem(USER_KEY));
    return { token: token || null, user: user || null };
  } catch {
    return { token: null, user: null };
  }
};

const saveToStorage = (token, user) => {                      // saves token user in localstorage after successful login/register
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
};

const clearStorage = () => {                                  // remove auth data from localStorage on logout
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
};

// THUNKS 
export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (credentials, { rejectWithValue }) => {
    try {
      await new Promise((r) => setTimeout(r, 600));

      const mockUsers = [
        { id: 1, name: 'Ram', email: 'ram123@gmail.com', password: 'password' },
        { id: 2, name: 'Shyam',    email: 'shyam@gmail.com',  password: 'password' },
      ];

      const found = mockUsers.find(
        (u) => u.email === credentials.email && u.password === credentials.password
      );

      if (!found) throw new Error('Invalid email or password');

      const { password: _removed, ...user } = found;
      const token =
        '194c8a72fff4ac159980e7480cc46f3246f7aee50080860d24f7cb860994928a.' +
        btoa(JSON.stringify({ sub: user.id, name: user.name, exp: Date.now() + 86400000 }));

      return { user, token };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const registerUser = createAsyncThunk(
  'auth/registerUser',
  async (credentials, { rejectWithValue }) => {
    try {
      await new Promise((r) => setTimeout(r, 600));

      const taken = ['ram123@gmail.com', 'shyam@gmail.com'];
      if (taken.includes(credentials.email)) {
        throw new Error('Email is already registered');
      }

      const user  = { id: Date.now(), name: credentials.name, email: credentials.email };
      const token =
        '194c8a72fff4ac159980e7480cc46f3246f7aee50080860d24f7cb860994928a.' +
        btoa(JSON.stringify({ sub: user.id, name: user.name, exp: Date.now() + 86400000 }));

      return { user, token };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const logoutUser = createAsyncThunk(
  'auth/logoutUser',
  async () => {
    await new Promise((r) => setTimeout(r, 200));
    return true;
  }
);

//SLICE
const { token, user } = loadFromStorage();

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user,
    token,  
    loading:         false,
    error:           null,
    isAuthenticated: !!token,
  },

  reducers: {
    clearAuthError: (state) => {                   //synchronous action to reset the error state 
      state.error = null;
    },
  },

  extraReducers: (builder) => {                  
    // LOGIN
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true; 
        state.error   = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        const { user, token }  = action.payload;
        state.loading          = false;
        state.user             = user;
        state.token            = token;
        state.isAuthenticated  = true;
        state.error            = null;
        saveToStorage(token, user);
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error   = action.payload;
      });

    // REGISTER
    builder
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error   = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        const { user, token }  = action.payload;
        state.loading          = false;
        state.user             = user;
        state.token            = token;
        state.isAuthenticated  = true;
        state.error            = null;
        saveToStorage(token, user);
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error   = action.payload;
      });

    // LOGOUT
    builder
      .addCase(logoutUser.fulfilled, (state) => {
        state.user            = null;
        state.token           = null;
        state.isAuthenticated = false;
        state.error           = null;
        clearStorage();
      });
  },
});

export const { clearAuthError } = authSlice.actions;
export default authSlice.reducer;  