import { createSlice } from "@reduxjs/toolkit";
import type { Loading } from "models/Loading";
import actAuthRegister from "./act/actAuthRegister";
import actAuthLogin from "./act/actAuthLogin";
import { isString } from "../../models/guards";

interface IAuthSlice {
  accessToken: string | null;
  user: {
    firstName: string;
    id: number;
    lastName: string;
    email: string;
  } | null;
  loading: Loading;
  error: string | null;
}
const initialState: IAuthSlice = {
  accessToken: null,
  user: null,
  loading: "idle",
  error: null,
};
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    resetUi:(state)=>{
        state.loading='idle'
        state.error=null
    },
    setLogOut:(state)=>{
      state.accessToken=null
      state.user=null
    }
  },
  extraReducers: (builder) => {
    builder.addCase(actAuthRegister.pending, (state) => {
      state.loading = "pending";
      state.error = null;
    });
    builder.addCase(actAuthRegister.fulfilled, (state) => {
      state.loading = "succeeded";
    });
    builder.addCase(actAuthRegister.rejected, (state, action) => {
      state.loading = "failed";
      if (isString(action.payload)) {
        state.error = action.payload;
      }
    });
    builder.addCase(actAuthLogin.pending, (state) => {
      state.loading = "pending";
      state.error = null;
    });
    builder.addCase(actAuthLogin.fulfilled, (state, action) => {
      state.loading = "succeeded";
      state.accessToken = action.payload.accessToken;
      state.user = action.payload.user;

    });
    builder.addCase(actAuthLogin.rejected, (state, action) => {
      state.loading = "failed";
      if (isString(action.payload)) {
        state.error = action.payload;
      }
    });
  },
});
export { actAuthRegister, actAuthLogin };
export const{resetUi,setLogOut}=authSlice.actions
export default authSlice.reducer;
