import { configureStore } from "@reduxjs/toolkit";
import PurchasesReducer from '../features/purchases/purchaseSlice'
import PackageReducer from '../features/packages/packageSlice'
import ProductReducer from '../features/products/productSlice'
import UserReducer from '../features/users/userSlice'

export const store=configureStore({
    reducer:{
       purchases:PurchasesReducer,
       packages:PackageReducer,
       products:ProductReducer,
       users:UserReducer
    }
})