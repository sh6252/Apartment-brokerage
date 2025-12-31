import * as purchaseService from './purchaseService'
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const myHistory = createAsyncThunk('purchase/fetchPurchase',
  async (userId, thunkAPI) => {
    try {
      const res = await purchaseService.fetchPurchase(userId);
      return res.data
    }
    catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message)
    }
  }
)
export const buy = createAsyncThunk('purchase/addPurchase',
  async ({userId, packageId}, thunkAPI) => {
    try {
      const res = await purchaseService.addPurchase({ buyDate: new Date(), userId, packageId })
      console.log("res", res.data);
      
      return res.data
    }
    catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message)
    }
  }
)

const initialState = {
  purchases: [],
  error: null
};

const purchaseSlice = createSlice({
  name: "purchase",
  initialState,
  reducers: {

  }, extraReducers: (builder) => {
    builder

      .addCase(myHistory.fulfilled, (state, action) => {

        state.purchases = action.payload;
        state.error = null
      })
      .addCase(myHistory.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(buy.fulfilled, (state, action) => {
        state.purchases.push(action.payload)
        state.error = null
      })
      .addCase(buy.rejected, (state, action) => {
        state.error = action.payload
      });
  }
})

export default purchaseSlice.reducer;