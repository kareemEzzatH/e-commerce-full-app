import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import axiosErrorHandler from "@utils/axiosErrorHandler";
import type{ RootState } from "@store/index";
const actPlaceOrderItems=createAsyncThunk("placeOrder/actpPlaceOrderItems",async(subTotal:number,ThunkApi)=>{
    const {getState,rejectWithValue}=ThunkApi
    const {auth,cart}=getState()as RootState
    const orderItem=cart.produtsFullInfo.map((el)=>({
        id:el.id,
        title:el.title,
        price:el.price,
        quntity:cart.items[el.id],
        img:el.img,
    }))
    try {
        const response=await axios.post("orders",{
            userId:auth.user?.id,
            items:orderItem,
            subTotalPrice:subTotal
        })
        return response.data
    } catch (error) {
        return rejectWithValue(axiosErrorHandler(error))
    }
})
export {actPlaceOrderItems}
