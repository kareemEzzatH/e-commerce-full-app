import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import axiosErrorHandler from "@utils/axiosErrorHandler";

type IAuthRgisterData={
    firstName:string,
    lastName:string,
    email:string,
    password:string
}

const actAuthRegister=createAsyncThunk('auth/actAuthRegister',async(formData:IAuthRgisterData,ThunkApi)=>{
    const {rejectWithValue}=ThunkApi
    try {
        const res=await axios.post('/register',formData)
        return res.data
    } catch (error) {
        return rejectWithValue(axiosErrorHandler(error))
    }

})
export default actAuthRegister
