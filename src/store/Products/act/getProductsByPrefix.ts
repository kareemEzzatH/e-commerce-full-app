import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import axiosErrorHandler from "@utils/axiosErrorHandler";

export const getProductsByPrefix=createAsyncThunk("Products/getProductsByPrefix",async(prefix:string,thunkApi)=>{
    const{rejectWithValue,signal}=thunkApi
try{
    const res=await axios.get(`products?cat_prefix=${prefix}`,{signal})
return res.data
}catch(error){
    return rejectWithValue(axiosErrorHandler(error))

}


})
