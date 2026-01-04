import { createAsyncThunk } from "@reduxjs/toolkit";
import type { RootState } from "@store/index";
import axios from "axios";
import axiosErrorHandler from "@utils/axiosErrorHandler";

const actGetProductsByItems=createAsyncThunk("cart/actGetProductsByItems",async(_,thunkApi)=>{
    const {rejectWithValue,getState,fulfillWithValue,signal}=thunkApi
    const {cart}=getState()as RootState
    const productsids=Object.keys(cart.items)
    const productsConcatenatId=productsids.map((el)=>(`id=${el}`)).join('&')
    const itemsId=Object.keys(cart.items)
    if (itemsId.length===0) {
        return fulfillWithValue([])
    }

    try {
        const response=await axios.get(`products?${productsConcatenatId}`,{signal})

        return response.data

    } catch (error) {
       return rejectWithValue(axiosErrorHandler(error))

    }

})
export {actGetProductsByItems}
