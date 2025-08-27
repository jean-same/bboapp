import { createSlice } from "@reduxjs/toolkit";

export const nestedScreenNameSlice = createSlice({
  name: "nestedScreenName",
  initialState: {
    current: null,
  },
  reducers: {
    setCurrentNestedScreenName: (state, action) => {
      state.current = action.payload;
    },
  },
});

export const { setCurrentNestedScreenName } = nestedScreenNameSlice.actions;
export const nestedScreenNameReducer = nestedScreenNameSlice.reducer;
