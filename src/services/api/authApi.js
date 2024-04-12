import axios from "axios";

import { host } from "../../utils/env";

export const login = async ({ email, password }) => {
  try {
    const response = await axios.post(
      `${host}/api/login`,
      { email: email, password: password },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    return response.data;
  } catch (error) {
    if (error.response?.status === 401) {
      throw new Error("Invalid email or password");
    } else if (error.response?.status === 500) {
      throw new Error("Server error");
    } else {
      throw new Error("Login failed");
    }
  }
};
