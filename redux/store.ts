import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import passwordResetReducers from './slices/passwordResetSlice';


export const store = configureStore({
  reducer: {
    auth: authReducer,
    forgotPassword: passwordResetReducers.forgotPassword,
    resetPassword: passwordResetReducers.resetPassword,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;