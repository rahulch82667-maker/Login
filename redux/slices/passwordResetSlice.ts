import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';

interface ForgotPasswordState {
  loading: boolean;
  error: string | null;
  success: boolean;
  message: string | null;
}

interface ResetPasswordState {
  loading: boolean;
  error: string | null;
  success: boolean;
  message: string | null;
}

interface ForgotPasswordCredentials {
  email: string;
}

interface ResetPasswordCredentials {
  token: string;
  password: string;
  confirmPassword: string;
}

export const forgotPassword = createAsyncThunk(
  'passwordReset/forgot',
  async (credentials: ForgotPasswordCredentials, { rejectWithValue }) => {
    try {
      const response = await axios.post('/api/auth/forgot-password', credentials);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'An error occurred');
    }
  }
);

export const resetPassword = createAsyncThunk(
  'passwordReset/reset',
  async (credentials: ResetPasswordCredentials, { rejectWithValue }) => {
    try {
      const response = await axios.post(`/api/auth/reset-password/${credentials.token}`, {
        password: credentials.password,
        confirmPassword: credentials.confirmPassword,
      });
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'An error occurred');
    }
  }
);

const forgotPasswordSlice = createSlice({
  name: 'forgotPassword',
  initialState: {
    loading: false,
    error: null as string | null,
    success: false,
    message: null as string | null,
  },
  reducers: {
    clearForgotPasswordState: (state) => {
      state.loading = false;
      state.error = null;
      state.success = false;
      state.message = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(forgotPassword.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
        state.message = null;
      })
      .addCase(forgotPassword.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.message = action.payload.message;
        state.error = null;
      })
      .addCase(forgotPassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        state.success = false;
        state.message = null;
      });
  },
});

// Reset Password Slice
const resetPasswordSlice = createSlice({
  name: 'resetPassword',
  initialState: {
    loading: false,
    error: null as string | null,
    success: false,
    message: null as string | null,
  },
  reducers: {
    clearResetPasswordState: (state) => {
      state.loading = false;
      state.error = null;
      state.success = false;
      state.message = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(resetPassword.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
        state.message = null;
      })
      .addCase(resetPassword.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.message = action.payload.message;
        state.error = null;
      })
      .addCase(resetPassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        state.success = false;
        state.message = null;
      });
  },
});

export const { clearForgotPasswordState } = forgotPasswordSlice.actions;
export const { clearResetPasswordState } = resetPasswordSlice.actions;

export default {
  forgotPassword: forgotPasswordSlice.reducer,
  resetPassword: resetPasswordSlice.reducer,
};