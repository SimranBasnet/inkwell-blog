import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { TOKEN_KEY, USER_KEY } from '../../utils/constants';

// ─── HELPERS ───────────────────────────────────────────────
const loadFromStorage = () => {
  try {
    const token = localStorage.getItem(TOKEN_KEY);
    const user  = JSON.parse(localStorage.getItem(USER_KEY));
    return { token: token || null, user: user || null };
  } catch {
    return { token: null, user: null };
  }
};

const saveToStorage = (token, user) => {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
};

const clearStorage = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
};

// ─── THUNKS ────────────────────────────────────────────────
export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (credentials, { rejectWithValue }) => {
    try {
      await new Promise((r) => setTimeout(r, 600));

      const mockUsers = [
        { id: 1, name: 'Alex Rivera', email: 'alex@inkwell.io', password: 'password' },
        { id: 2, name: 'Sam Chen',    email: 'sam@inkwell.io',  password: 'password' },
      ];

      const found = mockUsers.find(
        (u) => u.email === credentials.email && u.password === credentials.password
      );

      if (!found) throw new Error('Invalid email or password');

      const { password: _removed, ...user } = found;
      const token =
        'eyJhbGciOiJIUzI1NiJ9.' +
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

      const taken = ['alex@inkwell.io', 'sam@inkwell.io'];
      if (taken.includes(credentials.email)) {
        throw new Error('Email is already registered');
      }

      const user  = { id: Date.now(), name: credentials.name, email: credentials.email };
      const token =
        'eyJhbGciOiJIUzI1NiJ9.' +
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

// ─── SLICE ─────────────────────────────────────────────────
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
    clearAuthError: (state) => {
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