import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import projectReducer from '../features/project/projectSlice';
import issueReducer from '../features/issue/issueSlice'
import commentReducer from '../features/comment/commentSlice'
import messageReducer from '../features/message/messageSilce'

export const store = configureStore({
  reducer: {
      auth: authReducer,
      project:projectReducer,
      issue:issueReducer,
      comment: commentReducer,
      message:messageReducer,
       // Add your reducers here
  },
});
