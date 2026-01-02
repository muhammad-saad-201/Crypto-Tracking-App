import { createSlice } from "@reduxjs/toolkit";
import { fetchCoins } from "./thunks";

const initialState = {
  coins: [],
  currency: "USD",
  loading: false,
  error: null,
  
};

export const cryptoSlice = createSlice({
  name: "crypto",
  initialState,
  reducers: {
    setCurrency: (state, action) => {
      state.currency = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCoins.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCoins.fulfilled, (state, action) => {
        state.loading = false;
        state.coins = action.payload;
      })
      .addCase(fetchCoins.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});
export const { setCurrency } = cryptoSlice.actions;

export default cryptoSlice.reducer;
