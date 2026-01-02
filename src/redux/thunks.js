import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const fetchCoins = createAsyncThunk("crypto/fetchCoins", async (currency) => {
  const res = await axios.get("https://openapiv1.coinstats.app/coins", {
    params: {
      currency,
    },
    headers: {
      "X-API-KEY": import.meta.env.VITE_API_KEY,
    },
  });
  return res.data.result;
});

export { fetchCoins };
