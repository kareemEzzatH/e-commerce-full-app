import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import axiosErrorHandler from "@utils/axiosErrorHandler";
import type { RootState } from "@store/index";

type TDataType = "productsFullInfo" | "productsId";
const actGetWishList = createAsyncThunk(
  "wishList/actGetWishList",
  async (dataType: TDataType, ThunkApi) => {
    const { rejectWithValue, signal, getState } = ThunkApi;
    const { auth } = getState() as RootState;
    try {
      const userWishList = await axios.get<{ productId: number }[]>(
        `wishList?userId=${auth.user?.id}`,
        { signal }
      );
      if (!userWishList.data.length) {
        return { data: [], dataType: "empty" };
      }
      if (dataType === "productsId") {

        const concatinatedId = userWishList.data.map((el) => el.productId);
        return { data: concatinatedId, dataType: "productsId" };
      } else {
        const wishListconcatinatedid = userWishList.data
          .map((el) => `id=${el.productId}`)
          .join("&");
        const lastRes = await axios.get(`products?${wishListconcatinatedid}`);


        return { data: lastRes.data, dataType: "productsFullInfo" };
      }
    } catch (error) {
      return rejectWithValue(axiosErrorHandler(error));
    }
  }
);
export { actGetWishList };
