import "core-js/stable/atob";
import { jwtDecode } from "jwt-decode";

export const isTokenValid = (token) => {
  try {
    if (!token) {
      return false;
    }

    const decodedToken = jwtDecode(token);

    if (!decodedToken || !decodedToken.exp) {
      return false;
    }

    return Date.now() < decodedToken.exp * 1000;
  } catch (error) {
    console.error("Error validating token", error);
    return false;
  }
};

export const decodeToken = (token) => {
  if (!token) {
    return null;
  }
  try {
    return jwtDecode(token);
  } catch (error) {
    return null;
  }
};
