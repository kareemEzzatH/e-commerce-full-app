import { createSlice } from "@reduxjs/toolkit";
import { actLikeToggle } from "./act/actLikeToggle";
import type { Loading } from "models/Loading";
import type { Product } from "models/Product";
import { actGetWishList } from "./act/actGetWishList";
import { isString } from "../../models/guards";
import { setLogOut } from "@store/Auth/authSlice";

interface IWishListSlice{
    itemsId:number[],
    error:null|string,
    loading:Loading,
    productsFullFill:Product[]
}
const initialState:IWishListSlice={
    itemsId:[],
    error:null,
    loading:'idle',
    productsFullFill:[]
}
const wishListSlice=createSlice({
    name:"wishList",
    initialState,
    reducers:{
        productsFullFillCleanUp:(state)=>{
            state.productsFullFill=[]
        }
    },
    extraReducers:(builder)=>{
        builder.addCase(actLikeToggle.pending,(state)=>{
            state.error=null
        })
        builder.addCase(actLikeToggle.fulfilled,(state,action)=>{
            if (action.payload.type==="add") {
                state.itemsId.push(action.payload.productId)
            } else {
                state.itemsId=state.itemsId.filter((el)=>el!==action.payload.productId)
                state.productsFullFill=state.productsFullFill.filter((el)=>el.id!==action.payload.productId)

            }

        })
        builder.addCase(actLikeToggle.rejected,(state,action)=>{
            if ( isString(action.payload)) {
                state.error=action.payload
            }

        })
        builder.addCase(actGetWishList.pending,(state)=>{
            state.loading="pending"
            state.error=null

        })
        builder.addCase(actGetWishList.fulfilled,(state,action)=>{

            state.loading="succeeded"
            if(action.payload.dataType==="productsId"){

                state.itemsId=action.payload.data as number[]
            }else if (action.payload.dataType==="productsFullInfo") {
                state.productsFullFill=action.payload.data as Product[]
            }


        })
        builder.addCase(actGetWishList.rejected,(state,action)=>{
            if ( action.payload &&typeof action.payload === "string") {
                state.error=action.payload
            }
        })
        builder.addCase(setLogOut,(state)=>{
            state.itemsId=[]
            state.productsFullFill=[]
        })

    }
})
export {actLikeToggle,actGetWishList}
export const {productsFullFillCleanUp}=wishListSlice.actions

export default wishListSlice.reducer
