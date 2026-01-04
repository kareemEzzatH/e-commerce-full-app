import { createSlice } from "@reduxjs/toolkit";
import type { Product } from "models/Product";
import { getProductsByPrefix } from "./act/getProductsByPrefix";
 interface IProductsState{
    records:Product[],
    loading:"idle"|"pending"|"succeeded"|"failed",
    error:string|null
}
const initialState:IProductsState={
    records:[],
    loading:"idle",
    error:null
}

const productSlice=createSlice({
    name:"products",
    initialState,
    reducers:{
        productsRecordCleanUp:(state)=>{
            state.records=[]
        }
    },
    extraReducers:(builder)=>{
        builder.addCase(getProductsByPrefix.pending,(state)=>{
            state.loading="pending"
            state.error=null
        })
        builder.addCase(getProductsByPrefix.fulfilled,(state,action)=>{
            state.loading="succeeded"
            state.records=action.payload
            state.error=null


        })
        builder.addCase(getProductsByPrefix.rejected,(state)=>{
            state.loading="failed"
            state.error="Failed to fetch products"
        })}

})
export{getProductsByPrefix}
export const {productsRecordCleanUp} =productSlice.actions
export default  productSlice.reducer
