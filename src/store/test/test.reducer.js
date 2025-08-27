import { createSlice } from "@reduxjs/toolkit";

export const testSlice = createSlice({
  name: "test",
  initialState: {
    isTest: true,
  },
  reducers: {},
});

export const testReducer = testSlice.reducer;
