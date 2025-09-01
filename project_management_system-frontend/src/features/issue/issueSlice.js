// features/issues/issueSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';

// Create Issue
export const createIssue = createAsyncThunk(
  'issues/createIssue',
  async (issueData, thunkAPI) => {
    try {
      const res = await api.post('/api/issues', issueData);
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
  }
);

// Fetch Issues By Project ID
export const fetchIssuesByProjectId = createAsyncThunk(
  'issues/fetchByProjectId',
  async (projectId, thunkAPI) => {
    try {
      const res = await api.get(`/api/issues/project/${projectId}`);
      return { projectId, issues: res.data }; // wrap for easier reducer usage
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
  }
);

// Fetch Single Issue
export const fetchIssueById = createAsyncThunk(
  'issues/fetchById',
  async (issueId, thunkAPI) => {
    try {
      const res = await api.get(`/api/issues/${issueId}`);
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
  }
);

// Delete Issue
export const deleteIssue = createAsyncThunk(
  'issues/deleteIssue',
  async (issueId, thunkAPI) => {
    try {
      await api.delete(`/api/issues/${issueId}`);
      return issueId;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
  }
);

// Update Status
export const updateIssueStatus = createAsyncThunk(
  'issues/updateStatus',
  async ({ issueId, status }, thunkAPI) => {
    try {
      const res = await api.put(`/api/issues/${issueId}/status/${status}`);
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
  }
);

// Assign User
export const assignUserToIssue = createAsyncThunk(
  'issues/assignUser',
  async ({ issueId, userId }, thunkAPI) => {
    try {
      const res = await api.put(`/api/issues/${issueId}/assignee/${userId}`);
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
  }
);

// Initial state
const initialState = {
  issuesByProject: {}, // key: projectId, value: list of issues
  currentIssue: null,
  loading: false,
  error: null,
};

const issueSlice = createSlice({
  name: 'issue',
  initialState,
  reducers: {
    clearCurrentIssue: (state) => {
      state.currentIssue = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Create Issue
      .addCase(createIssue.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createIssue.fulfilled, (state, action) => {
        state.loading = false;
        const issue = action.payload;
        const pid = issue.projectId;
        if (!state.issuesByProject[pid]) {
          state.issuesByProject[pid] = [];
        }
        state.issuesByProject[pid].push(issue);
      })
      .addCase(createIssue.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch Issues by Project ID
      .addCase(fetchIssuesByProjectId.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchIssuesByProjectId.fulfilled, (state, action) => {
        const { projectId, issues } = action.payload;
        state.issuesByProject[projectId] = issues;
        state.loading = false;
      })
      .addCase(fetchIssuesByProjectId.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch Single Issue
      .addCase(fetchIssueById.fulfilled, (state, action) => {
        state.currentIssue = action.payload;
      })

      // Delete Issue
      .addCase(deleteIssue.fulfilled, (state, action) => {
        const id = action.payload;
        for (const pid in state.issuesByProject) {
          state.issuesByProject[pid] = state.issuesByProject[pid].filter(
            (issue) => issue.id !== id
          );
        }
      })

      // Update Issue Status
    .addCase(updateIssueStatus.fulfilled, (state, action) => {
  const updatedIssue = action.payload;
  
  // Update currentIssue if it's the one being updated
  if (state.currentIssue?.id === updatedIssue.id) {
    state.currentIssue = updatedIssue;
  }
  
  // Update issuesByProject
  const pid = updatedIssue.projectId;
  if (pid && state.issuesByProject[pid]) {
    const index = state.issuesByProject[pid].findIndex(i => i.id === updatedIssue.id);
    if (index !== -1) {
      state.issuesByProject[pid][index] = updatedIssue;
    }
  }
})

      // Assign User to Issue
      .addCase(assignUserToIssue.fulfilled, (state, action) => {
      const updatedIssue = action.payload;
      
      // Update currentIssue if it's the one being updated
      if (state.currentIssue?.id === updatedIssue.id) {
        state.currentIssue = updatedIssue;
      }
      
      // Update issuesByProject
      const pid = updatedIssue.projectId;
      if (pid && state.issuesByProject[pid]) {
        const index = state.issuesByProject[pid].findIndex(i => i.id === updatedIssue.id);
        if (index !== -1) {
          state.issuesByProject[pid][index] = updatedIssue;
        }
      }
    })
  },
});

export const { clearCurrentIssue } = issueSlice.actions;
export default issueSlice.reducer;
