import { createAsyncThunk } from "@reduxjs/toolkit";
import { login } from "../../services/api/auth.api";
import {
  saveUser,
  removeUser,
} from "../../services/async-storage/auth.async.storage";

export const loginThunk = createAsyncThunk(
  "auth/login",
  async (credentials, { rejectWithValue }) => {
    try {
      const user = await login(credentials);

      const userToSave = {
        data: user.data.userBboData.user,
        token: user.token,
      };

      await saveUser(userToSave);

      return user;
    } catch (error) {
      //console.error("Error logging in thunk", error);
      return rejectWithValue(error.message || "Login failed");
    }
  }
);

export const logoutThunk = createAsyncThunk(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      await removeUser();

      return null;
    } catch (error) {
      return rejectWithValue("Logout failed");
    }
  }
);
