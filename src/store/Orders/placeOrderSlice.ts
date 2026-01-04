import { createSlice } from "@reduxjs/toolkit";
import { actPlaceOrderItems } from "./act/actPlaceOrderItems";
import { actGetOrderList } from "./act/actGetOrderList";
import type { Loading } from "models/Loading";
import type { TOrderItem } from "../../models/OrderItem";
import { isString } from "../../models/guards";
interface IPlaceOrderState {
  loading: Loading;
  error: null | string;
  orderList: TOrderItem[];
}
const initialState: IPlaceOrderState = {
  loading: "idle",
  error: null,
  orderList: [],
};
const placeOrderSlice = createSlice({
  name: "placeOrder",
  initialState,
  reducers: {
    cleanup: (state) => {
      (state.loading = "idle"), (state.error = null);
      state.orderList=[]
    },
  },
  extraReducers: (builder) => {
    builder.addCase(actPlaceOrderItems.pending, (state) => {
      state.loading = "pending";
      state.error = null;
    });
    builder.addCase(actPlaceOrderItems.fulfilled, (state, action) => {
      state.loading = "succeeded";
      state.error = null;
      state.orderList = action.payload;
    });
    builder.addCase(actPlaceOrderItems.rejected, (state, action) => {
      state.loading = "failed";
      if (isString(action.payload)) {
        state.error = action.payload;
      }
    });
    builder.addCase(actGetOrderList.pending, (state) => {
      state.loading = "pending";
      state.error = null;
    });
    builder.addCase(actGetOrderList.fulfilled, (state, action) => {
      state.loading = "succeeded";
      state.error = null;
      state.orderList =action.payload;
    });
    builder.addCase(actGetOrderList.rejected, (state, action) => {
      state.loading = "failed";
      if (isString(action.payload)) {
        state.error = action.payload;
      }
    });
  },
});
export const {cleanup}=placeOrderSlice.actions
export { actPlaceOrderItems,actGetOrderList };
export default placeOrderSlice.reducer;
