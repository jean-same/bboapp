import { persistStore, persistReducer } from "redux-persist";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { configureStore } from "@reduxjs/toolkit";
import logger from "redux-logger";

import {
  authMiddleware,
  tokenVerification,
} from "./middleware/auth-middleware";

import { rootReducer } from "./root-reducer";

const persistConfig = {
  key: "root",
  storage: AsyncStorage,
  whitelist: ["auth", "nestedScreenName"],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) => {
    const middleware = getDefaultMiddleware({
      serializableCheck: false,
    });

    if (process.env.NODE_ENV === "development") {
      middleware.push(logger);
    }

    middleware.push(authMiddleware);
    //middleware.push(tokenVerification);
    return middleware;
  },
});

export const persistor = persistStore(store);
