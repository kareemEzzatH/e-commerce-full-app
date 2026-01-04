import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "@store/index";
const itmes=(state:RootState)=>state.cart.items
export const getCartTotalQuantitySelector=createSelector(itmes,(items)=>{
    const quantities = Object.values(items)
    .reduce((total, qty) => total + qty, 0);

    return quantities;


})
