import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import axiosErrorHandler from "@utils/axiosErrorHandler";
interface IAuthLoginData{
    email:string,
    password:string

}
interface IResponseData{
    accessToken:string,
    user:{
        email:string,
        firstName:string,
        lastName:string,
        id:number
    }
}
const actAuthLogin=createAsyncThunk('auth/actAuthLogin',async(FormData:IAuthLoginData,ThunkApi)=>{
const {rejectWithValue}=ThunkApi
    try {
        const res =await axios.post<IResponseData>('/login',FormData)
            
        return res.data


    } catch (error) {
        return rejectWithValue(axiosErrorHandler(error))

    }
})
export default actAuthLogin
