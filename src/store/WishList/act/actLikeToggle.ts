import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import axiosErrorHandler from "@utils/axiosErrorHandler";
import type { RootState } from "@store/index";


const actLikeToggle = createAsyncThunk(
  "wishList/actLikeToggle",
  async (id: number, ThunkApi) => {
    const { rejectWithValue ,getState} = ThunkApi;
    const {auth}=getState() as RootState
    const userId=auth.user?.id
    try {
      const res = await axios.get(`wishList?userId=${auth.user?.id}&productId=${id}`);
      if (res.data.length > 0) {
        await axios.delete(`wishList/${res.data[0].id}`);
        return { type: "remove", productId: id };
      } else {
        await axios.post(`wishList/`, { userId:userId , productId: id });
        return { type: "add", productId: id };
      }
    } catch (error) {
      return rejectWithValue(axiosErrorHandler(error))
    }
  }
);
export { actLikeToggle };
