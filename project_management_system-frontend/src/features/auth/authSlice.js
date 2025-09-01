import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';

// -----------------------------
// Async Thunks
// -----------------------------

export const register = createAsyncThunk('/auth/register', async ({ data, navigate }, thunkAPI) => {
  try {
    const res = await api.post('/auth/signup', data);
    if (res.data.jwt) {
      localStorage.setItem('token', res.data.jwt);
      await thunkAPI.dispatch(getUser());
      navigate('/');
    }
    return res.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.response?.data?.message || err.message);
  }
});

export const login = createAsyncThunk('/auth/login', async ({ data, navigate }, thunkAPI) => {
  try {
    const res = await api.post('/auth/login', data);
    if (res.data.jwt) {
      localStorage.setItem('token', res.data.jwt);
      await thunkAPI.dispatch(getUser());
      navigate('/');
    }
    return res.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.response?.data?.message || err.message);
  }
});


export const getUser = createAsyncThunk('/api/users/profile', async (_, thunkAPI) => {
  try {
    const token = localStorage.getItem('token');
    const res = await api.get('/api/users/profile', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    localStorage.setItem('user', JSON.stringify(res.data));
    return res.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.response?.data?.message || err.message);
  }
});

export const getUserById = createAsyncThunk('/api/users/getById', async (userId, thunkAPI) => {
  try {
    const res = await api.get(`/api/users/${userId}`);
    return res.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.response?.data?.message || err.message);
  }
});

export const updateUserProjectSize = createAsyncThunk('/api/users/updateProjectSize', async ({ userId, number }, thunkAPI) => {
  try {
    const res = await api.put(`/api/users/${userId}/updateProjectSize?number=${number}`);
    
    localStorage.setItem('projectSize', JSON.stringify(res.data));
    return res.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.response?.data?.message || err.message);
  }
});

// -----------------------------
// Initial State
// -----------------------------

const storedUser = localStorage.getItem('user');
const storedToken = localStorage.getItem('token');

const initialState = {
  user: storedUser ? JSON.parse(storedUser) : null,
  token: storedToken || null,
  projectSize:0,
  loading: false,
  error: null,
};

// -----------------------------
// Slice
// -----------------------------

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    },
  },
  extraReducers: (builder) => {
    const handleAsync = (thunk, onSuccess) => {
      builder
        .addCase(thunk.pending, (state) => {
          state.loading = true;
          state.error = null;
        })
        .addCase(thunk.fulfilled, (state, action) => {
          state.loading = false;
          onSuccess?.(state, action);
        })
        .addCase(thunk.rejected, (state, action) => {
          state.loading = false;
          state.error = action.payload;
        });
    };

    handleAsync(register, (state, action) => {
      state.user = action.payload;
      if (action.payload.jwt) state.token = action.payload.jwt;
    });

    handleAsync(login, (state, action) => {
      state.user = action.payload;
      if (action.payload.jwt) state.token = action.payload.jwt;
    });

  
    handleAsync(getUser, (state, action) => {
      state.user = action.payload;
    });
    handleAsync(getUserById, (state, action) => {
  state.user = action.payload;
});

handleAsync(updateUserProjectSize, (state, action) => {
  state.projectSize = action.payload;
});


  
  },
});

// -----------------------------
// Exports
// -----------------------------

export const { logout } = authSlice.actions;
export default authSlice.reducer;
