import { createSlice } from "@reduxjs/toolkit";
import type { Category } from "models/Category";
import actGetCategories from "./act/actGetCategories";
import type { Loading } from "models/Loading";
import { isString } from "../../models/guards";
interface ICategoriesState{
    records:Category[],
    loading:Loading,
    error:string|null
}
const initialState:ICategoriesState={
    records:[],
    loading:"idle",
    error:null
}

const categoriesSlice=createSlice({
    name:"categories",
    initialState,
    reducers:{
        cleanUp:(state)=>{
            state.records=[]


        }
    },
    extraReducers:(builder)=>{
        builder.addCase(actGetCategories.pending,(state)=>{
            state.loading='pending'
            state.error=null
        })
        builder.addCase(actGetCategories.fulfilled,(state,action)=>{
            state.loading='succeeded'
            state.records=action.payload

        })
        builder.addCase(actGetCategories.rejected,(state,action)=>{
            state.loading='failed'

            if(isString(action.payload)){
                state.error=action.payload
            }
        })
    }
})
export const {cleanUp}=categoriesSlice.actions
export{actGetCategories}
export default  categoriesSlice.reducer
