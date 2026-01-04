import { createAsyncThunk } from "@reduxjs/toolkit";
import type { RootState } from "@store/index";
import axios from "axios";
import axiosErrorHandler from "@utils/axiosErrorHandler";
import type { TOrderItem } from "models/OrderItem";
type TOrderListResponse=TOrderItem[]
const actGetOrderList=createAsyncThunk('placeOrder/actGetOrderList',async(_,thunkApi)=>{
    const {rejectWithValue,getState,signal}=thunkApi
    const {auth}=getState()as RootState
    try {
        const res=await axios.get<TOrderListResponse>(`orders?userId=${auth.user?.id}`,{signal})
        
        return res.data
    } catch (error) {
        return rejectWithValue(axiosErrorHandler(error))
    }
})
export {actGetOrderList}
