import { createSlice } from "@reduxjs/toolkit";
import type { Product } from "models/Product";
import { actGetProductsByItems } from "./act/actGetProductsByItems";
import type { Loading } from "models/Loading";
import { isString } from "../../models/guards";


interface ICartState {
  items: { [key: string]: number };
  produtsFullInfo: Product[];
  loading:Loading,
  error:null|string


}

const initialState: ICartState = {
  items: {},
  produtsFullInfo: [],
  loading:"idle",
  error:null
};
const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const productId = action.payload;
      if (state.items[productId]) {
        state.items[productId] += 1;
      } else {
        state.items[productId] = 1;
      }

    },
    changeQuantityOfItem:(state,action)=>{
      state.items[action.payload.id]=action.payload.quntity

    },
    removeItem:(state,action)=>{
      delete state.items[action.payload]
      state.produtsFullInfo=state.produtsFullInfo.filter((el)=>{
        return el.id!==action.payload
      })
    } ,
    cartProductsFullInfoCleanUp:(state)=>{
        state.produtsFullInfo=[]
      },
      cleanUpCartAfterClickOnPlaceOrderButton:(state)=>{
        state.items={},
        state.produtsFullInfo=[]
      }
  },
  extraReducers:(builder)=>{
    builder.addCase(actGetProductsByItems.pending,(state)=>{
      state.loading="pending"
      state.error=null

    })
    builder.addCase(actGetProductsByItems.fulfilled,(state,action)=>{
      state.loading='succeeded'
      state.produtsFullInfo=action.payload
      state.error=null

    })
    builder.addCase(actGetProductsByItems.rejected,(state,action)=>{
      state.loading='failed'
        if (isString(action.payload)) {
          state.error=action.payload

        }

    })
  }

});
export{actGetProductsByItems}
export const { addToCart,changeQuantityOfItem,removeItem ,cartProductsFullInfoCleanUp,cleanUpCartAfterClickOnPlaceOrderButton} = cartSlice.actions;
export default cartSlice.reducer;
