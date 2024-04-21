import { combineReducers } from "@reduxjs/toolkit";
import { authReducer } from "./auth/auth.reducer";
import { cinemaReducer } from "./cinema/cinema.reducer";
import { nestedScreenNameReducer } from "./screen-name/nested-screen-name.reducer";
//import { testReducer } from "./test/test.reducer";

export const rootReducer = combineReducers({
  //test: testReducer,
  auth: authReducer,
  cinema: cinemaReducer,
  nestedScreenName: nestedScreenNameReducer,
});
