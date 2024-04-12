import { createSlice } from "@reduxjs/toolkit";
import { loginThunk, logoutThunk } from "./auth.thunk";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    isAuthenticated: false,
    user: null,
    loading: false,
    error: null,
  },
  reducers: {
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.error = null;
      state.loading = false;
    },
    setUser: (state, action) => {
      state.isAuthenticated = true;
      state.user = {
        data: action.payload.data,
        token: action.payload.token,
      };
      state.error = null;
      state.loading = false;
    },
    reset: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.error = null;
      state.loading = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginThunk.pending, (state) => {
        state.loading = true;
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        console.log("action.payload", action.payload.token);
        return {
          ...state,
          isAuthenticated: true,
          user: {
            data: action.payload.data.userBboData.user,
            token: action.payload.token,
          },
          error: null,
          loading: false,
        };
      })
      .addCase(loginThunk.rejected, (state, action) => {
        console.log("action.error", action.payload);
        state.isAuthenticated = false;
        state.user = null;
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(logoutThunk.fulfilled, (state) => {
        state.isAuthenticated = false;
        state.user = null;
        state.loading = false;
        state.error = null;
      });
  },
});

export const { logout, setUser, reset } = authSlice.actions;
export const authReducer = authSlice.reducer;
