// features/project/projectSlice.js

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';

// Thunks
export const fetchProjects = createAsyncThunk(
  'projects/fetchProjects',
  async ({ category, tag }, thunkAPI) => {
    try {
      const params = {};
      if (category) params.category = category;
      if (tag) params.tag = tag;

      const response = await api.get('/api/projects', { params });
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const searchProjects = createAsyncThunk(
  'projects/searchProjects',
  async (keyword, thunkAPI) => {
    try {
      const response = await api.get('/api/projects/search', {
        params: { keyword },
      });
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const getProjectById = createAsyncThunk(
  'projects/getProjectById',
  async (projectId, thunkAPI) => {
    try {
      const response = await api.get(`/api/projects/${projectId}`);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const createProject = createAsyncThunk(
  'projects/createProject',
  async (projectData, thunkAPI) => {
    try {
      const response = await api.post('/api/projects', projectData);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const updateProject = createAsyncThunk(
  'projects/updateProject',
  async ({ projectId, projectData }, thunkAPI) => {
    try {
      const response = await api.patch(
        `/api/projects/${projectId}`,
        projectData
      );
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const deleteProject = createAsyncThunk(
  'projects/deleteProject',
  async (projectId, thunkAPI) => {
    try {
      const response = await api.delete(`/api/projects/${projectId}`);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const getChatByProjectId = createAsyncThunk(
  'projects/getChatByProjectId',
  async (projectId, thunkAPI) => {
    try {
      const response = await api.get(`/api/projects/${projectId}/chat`);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const inviteUserToProject = createAsyncThunk(
  'projects/inviteUserToProject',
  async (reqData, thunkAPI) => {
    try {
      const response = await api.post('/api/projects/invite',reqData);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const acceptInvitation = createAsyncThunk(
  'projects/acceptInvitation',
  async (token, thunkAPI) => {
    try {
     const response = await api.post(
  `/api/projects/accept_invitation?token=${token}`
);

      return response.data; // MessageResponse expected here
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const removeUserFromProject = createAsyncThunk(
  'projects/removeUserFromProject',
  async ({ projectId, userId }, thunkAPI) => {
    try {
      const response = await api.delete(
        `/api/projects/${projectId}/remove_user/${userId}`
      );
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Slice
const projectSlice = createSlice({
  name: 'project',
  initialState: {
    projects: [],
    currentProject: null,
    chat: null,
    loading: false,
    error: null,
    message: null, // for invitation accept success
  },
  reducers: {
    clearProjectMessage: (state) => {
      state.message = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProjects.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProjects.fulfilled, (state, action) => {
        state.loading = false;
        state.projects = action.payload;
      })
      .addCase(fetchProjects.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(searchProjects.fulfilled, (state, action) => {
        state.projects = action.payload;
      })
      .addCase(getProjectById.fulfilled, (state, action) => {
        state.currentProject = action.payload;
      })
      .addCase(createProject.fulfilled, (state, action) => {
        state.projects.push(action.payload);
      })
      .addCase(updateProject.fulfilled, (state, action) => {
        const idx = state.projects.findIndex(
          (p) => p.id === action.payload.id
        );
        if (idx !== -1) state.projects[idx] = action.payload;
      })
      .addCase(deleteProject.fulfilled, (state, action) => {
        state.projects = state.projects.filter(
          (p) => p.id !== action.meta.arg
        );
      })
      .addCase(getChatByProjectId.fulfilled, (state, action) => {
        state.chat = action.payload;
      })
      .addCase(inviteUserToProject.fulfilled, () => {})
     .addCase(acceptInvitation.fulfilled, (state, action) => {
  state.currentProject = action.payload; // Set the updated project
  state.message = 'Invitation accepted successfully';
})

      .addCase(removeUserFromProject.fulfilled, () => {});
  },
});

export const { clearProjectMessage } = projectSlice.actions;

export default projectSlice.reducer;
