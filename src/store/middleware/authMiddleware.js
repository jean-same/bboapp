import {
  getUser,
  removeUser,
} from "../../services/asyncStorage/auth.async.storage";
import { setUser, reset } from "../auth/auth.reducer";
import logoutThunk from "../auth/auth.thunk";
import { isTokenValid } from "../../utils/jwt-utils";

const loadUserFromAsyncStorage = async (store) => {
  try {
    const user = await getUser();
    console.log("user in app init", user);
    if (user) {
      console.log("user in app init exist", user);
      if (user && isTokenValid(user.token)) {
        console.log("user in app init token valid", user);
        store.dispatch(setUser(user));
        console.log("user in app init token valid", user);
      }
    } else {
      store.dispatch(reset());
      await removeUser();
    }
  } catch (error) {
    console.error("Error loading user from AsyncStorage", error);
  }
};

export const tokenVerification = (store) => (next) => (action) => {
  const { auth } = store.getState();

  if (action.type !== "logout" && auth.user && !isTokenValid(auth.user.token)) {
    store.dispatch(logoutThunk());
  }

  return next(action);
};

export const authMiddleware = (store) => (next) => (action) => {
  switch (action.type) {
    case "APP_INIT":
      loadUserFromAsyncStorage(store);
      break;
    case "LOGOUT_REQUEST":
      store.dispatch(logoutThunk());
      break;
    default:
      break;
  }

  return next(action);
};
