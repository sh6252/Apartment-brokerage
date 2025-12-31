import * as userService from "./userService";

import { createSlice ,createAsyncThunk} from "@reduxjs/toolkit";

export const loginUser = createAsyncThunk(
    "user/login",
    async ({email,password}, thunkAPI) => {
      try {
        await userService.login({email,password});
        const res=await userService.loginByEmail(email) 
        return res.data;
      } catch (err) {
        return thunkAPI.rejectWithValue(err.response?.data || err.message);
      }
    }
  );
  export const registerUser = createAsyncThunk(
    "user/register",
    async (userData, thunkAPI) => {
      try {
        const res = await userService.register(userData);       
        return res.data;
      } catch (err) {
        return thunkAPI.rejectWithValue(err.response?.data || err.message);
      }
    }
  );
  
  const initialState = {
    user:null,
    loading: false,
    error: null,
  };

const userSlice=createSlice({
    name:"user",
    initialState,
    reducers:{
        logout:(state)=>{
            state.user=null
        }
    }, extraReducers: (builder) => {
        builder
          .addCase(loginUser.pending, (state) => {            
            state.loading = true;
            state.error = null;
          })
          .addCase(loginUser.fulfilled, (state, action) => {
            state.loading = false;
            state.user = action.payload;
          })
          .addCase(loginUser.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
          })
          .addCase(registerUser.rejected,(state,action)=>{
            state.loading = false;
            state.error = action.payload;
          })
          .addCase(registerUser.fulfilled, (state, action) => {
               
            state.loading = false;
            state.user = action.payload;
          });
      }
})
export const { logout } = userSlice.actions;
export default userSlice.reducer;
