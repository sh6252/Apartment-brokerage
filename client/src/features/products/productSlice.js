import { createAsyncThunk } from "@reduxjs/toolkit";
import * as ProductService from './productService'
import { createSlice } from "@reduxjs/toolkit";
import { calculateDays } from "../../pages/calcDays";

export const allProducts = createAsyncThunk('product/fetchProducts',
    async (thunkAPI) => {
        try {
            const res = await ProductService.fetchProducts()
            res.data=res.data.filter(product => product.published === true&&calculateDays(product.published,7)>0);
            return res.data
        }
        catch (err) {
            return thunkAPI.rejectWithValue(err.response?.data || err.message)
        }
    })
export const addProduct = createAsyncThunk('product/postProduct',
    async (product, thunkAPI) => {
        try {
            
            const res = await ProductService.postProduct(product)

            return res.data
        }
        catch (err) {
            console.log(err)
            return thunkAPI.rejectWithValue(err.response?.data || err.message)
        }
    })
export const productsByCity = createAsyncThunk('product/productsByCity',
    async ( city , thunkAPI) => {
        try {
            let res;
            if (city.length > 0)
                res = await ProductService.fetchProductsByCity(city)
            else
                res = await ProductService.fetchProducts()
            return res.data
        }
        catch (err) {
            return thunkAPI.rejectWithValue(err.response?.data || err.message)
        }
    })
    export const deleteProduct=createAsyncThunk('product/delete',
       async (id, thunkAPI) => {
        try {
              await ProductService.deleteProduct(id)
              return id
        }
        catch (err) {
            return thunkAPI.rejectWithValue(err.response?.data || err.message)
        }
    }) 
    export const editProduct=createAsyncThunk('product/edit',
       async ({id,product}, thunkAPI) => {
 try {    
              const res=await ProductService.editProduct(id,product)
              return res.data
        }
        catch (err) {
            return thunkAPI.rejectWithValue(err.response?.data || err.message)
        }
       })
    export const myProducts=createAsyncThunk('product/myProduct',
     async (id, thunkAPI) => {
        try {
              const res=await ProductService.fetchMyProducts(id)
              return res.data
        }
        catch (err) {
            return thunkAPI.rejectWithValue(err.response?.data || err.message)
        }
    }) 


const initialState = {
    products: [],
    error: null
}
const productsSlice = createSlice({
    name: "product",
    initialState,
    reducers: {

    },
    extraReducers: (builder) => {
        builder
            .addCase(allProducts.fulfilled, (state, action) => {
                state.products = action.payload
                state.error = null
            })
            .addCase(allProducts.rejected, (state, action) => {
                state.error = action.payload;
            })
            .addCase(addProduct.fulfilled, (state, action) => {
                state.products.push(action.payload);
                state.error = null
            })
            .addCase(addProduct.rejected, (state, action) => {
                state.error = action.payload;
            })
            .addCase(productsByCity.fulfilled, (state, action) => {
                state.products = action.payload
                state.error = null
            })
            .addCase(productsByCity.rejected, (state, action) => {
                state.error = action.payload;
            })
            .addCase(deleteProduct.fulfilled, (state, action) => {
               state.products= state.products.filter(product => product.id !== action.payload)
               state.error = null
            })
            .addCase(deleteProduct.rejected, (state, action) => {
                state.error = action.payload;
            })
            .addCase(editProduct.fulfilled, (state, action) => {
                state.products= state.products.filter(product => product.id !== action.payload.id)
                state.products.push(action.payload);
                state.error = null
            })
            .addCase(editProduct.rejected, (state, action) => {
                console.log(action.payload)
                state.error = action.payload;
            })
            .addCase(myProducts.fulfilled, (state, action) => {
               state.products= action.payload;
               state.error = null
            })
            .addCase(myProducts.rejected, (state, action) => {
                state.error = action.payload;
            });


    }
});

export default productsSlice.reducer