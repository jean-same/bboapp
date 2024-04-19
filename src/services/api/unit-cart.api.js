import axios from "axios";

import { host } from "../../utils/env";

export const check = async ({ cinemaId, cardNumber, token }) => {
  try {
    const response = await axios.get(
      `${host}/api/cinema/${cinemaId}/card/${cardNumber}/check`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.data;
  } catch (error) {
    throw error;
  }
};

export const burn = async ({ cinemaId, cardNumber, token }) => {
  try {
    const response = await axios.post(
      `${host}/api/cinema/${cinemaId}/card/${cardNumber}/burn`,
      {},
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.data;
  } catch (error) {
    throw error;
  }
};
