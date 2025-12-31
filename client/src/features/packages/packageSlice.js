import { createSlice ,createAsyncThunk} from "@reduxjs/toolkit";
import * as packageService from './packagesService'

export const allPackages=createAsyncThunk("package/fetchPackages",
    async(thunkAPI)=>{
try{
    const res=await packageService.fetchPackages();
      
    return res.data
}
catch(err){
            console.log(err)
            return thunkAPI.rejectWithValue(err.response?.data||err.message)
            
        }
})

const initialState={
    packages:[],
     error:null
}

const packageSlice=createSlice({
name:"package",
initialState,
reducers:{},
extraReducers:(builder)=>{
builder
.addCase(allPackages.fulfilled,(state,action)=>{
   state.packages=action.payload
})
 .addCase(allPackages.rejected, (state, action) => {
         
            state.error = action.payload;
          });
}
})
export default packageSlice.reducer