
import { createSlice } from "@reduxjs/toolkit";

import {
  fetchCurrentUser,
  loginUser,
  logoutUser,
  registerUser,
  verifyOtp,
} from "./authThunks";

const initialState = {
  user: null,
  isAuthenticated: false,

  // Initial session verification
  checkingAuth: true,

  // Login, registration and OTP operations
  loading: false,

  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder

      // --------------------------------
      // FETCH CURRENT USER
      // --------------------------------

      .addCase(fetchCurrentUser.pending, (state) => {
        state.checkingAuth = true;
        state.error = null;
      })

      .addCase(fetchCurrentUser.fulfilled, (state, action) => {
        state.checkingAuth = false;
        state.user = action.payload;
        state.isAuthenticated = true;
      })

      .addCase(fetchCurrentUser.rejected, (state, action) => {
        state.checkingAuth = false;
        state.user = null;
        state.isAuthenticated = false;
        state.error = action.payload || action.error.message;
      })

      // --------------------------------
      // LOGIN
      // --------------------------------

      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
        state.error = null;
      })

      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.user = null;
        state.isAuthenticated = false;
        state.error = action.payload || action.error.message;
      })

      // --------------------------------
      // VERIFY OTP
      // --------------------------------

      .addCase(verifyOtp.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(verifyOtp.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
        state.error = null;
      })

      .addCase(verifyOtp.rejected, (state, action) => {
        state.loading = false;
        state.user = null;
        state.isAuthenticated = false;
        state.error = action.payload || action.error.message;
      })

      // --------------------------------
      // REGISTER
      // --------------------------------

      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(registerUser.fulfilled, (state) => {
        state.loading = false;
        state.error = null;
      })

      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      })

      // --------------------------------
      // LOGOUT
      // --------------------------------

      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.isAuthenticated = false;
        state.error = null;
      });
  },
});

export default authSlice.reducer;
