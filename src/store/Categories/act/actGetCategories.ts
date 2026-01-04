import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import axiosErrorHandler from "@utils/axiosErrorHandler";
import type { Category } from "models/Category";
 export const actGetCategories=createAsyncThunk('categories/actGetCategories',async(_,thunkApi)=>{
    const {rejectWithValue,signal}=thunkApi
    try {
        const res=await axios.get<Category[]>("category",{signal})
        return res.data
    } catch(error) {
        return rejectWithValue(axiosErrorHandler(error))


    }







 })
 export default actGetCategories
