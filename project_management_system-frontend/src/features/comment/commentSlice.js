// features/comments/commentSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';

// Create Comment
export const createComment = createAsyncThunk(
  'comments/createComment',
  async ({ issueId, content }, thunkAPI) => {
    try {
      const res = await api.post('/api/comments', { issueId, content });
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
  }
);

// Fetch Comments by Issue ID
export const fetchCommentsByIssueId = createAsyncThunk(
  'comments/fetchByIssueId',
  async (issueId, thunkAPI) => {
    try {
      const res = await api.get(`/api/comments/${issueId}`);
      return { issueId, comments: res.data };
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
  }
);

// Delete Comment
export const deleteComment = createAsyncThunk(
  'comments/deleteComment',
  async (commentId, thunkAPI) => {
    try {
      await api.delete(`/api/comments/${commentId}`);
      return commentId;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
  }
);

// Initial state
const initialState = {
  commentsByIssue: {}, // key: issueId, value: list of comments
  loading: false,
  error: null,
};

const commentSlice = createSlice({
  name: 'comment',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Create Comment
      .addCase(createComment.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createComment.fulfilled, (state, action) => {
        state.loading = false;
        const comment = action.payload;
        const issueId = comment.issue?.id;
        if (!state.commentsByIssue[issueId]) {
          state.commentsByIssue[issueId] = [];
        }
        state.commentsByIssue[issueId].push(comment);
      })
      .addCase(createComment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch Comments by Issue ID
      .addCase(fetchCommentsByIssueId.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCommentsByIssueId.fulfilled, (state, action) => {
        const { issueId, comments } = action.payload;
        state.commentsByIssue[issueId] = comments;
        state.loading = false;
      })
      .addCase(fetchCommentsByIssueId.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Delete Comment
      .addCase(deleteComment.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteComment.fulfilled, (state, action) => {
        state.loading = false;
        const commentId = action.payload;
        for (const issueId in state.commentsByIssue) {
          state.commentsByIssue[issueId] = state.commentsByIssue[issueId].filter(
            (comment) => comment.id !== commentId
          );
        }
      })
      .addCase(deleteComment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default commentSlice.reducer;
