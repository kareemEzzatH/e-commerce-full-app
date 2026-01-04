import { combineReducers, configureStore } from "@reduxjs/toolkit";
import catigoriesSlice from "./Categories/categoriesSlice";
import productsSlice from "./Products/productSlice";
import cartSlice from "./Cart/cartSlice";
import { persistReducer, persistStore } from "redux-persist";
import wishListSlice from "./WishList/wishListSlice";
import authSlice from "@store/Auth/authSlice";
import placeOrder from "./Orders/placeOrderSlice";

import storage from "redux-persist/lib/storage"; // defaults to localStorage for web

const cartPerisitConfig = {
  key: "cart",
  storage,
  whiteList: ["items"],
};
const authtPerisitConfig = {
  key: "auth",
  storage,
  whiteList: ["accessToken", "user"],
};

const rootReducer = combineReducers({
  categories: catigoriesSlice,
  Products: productsSlice,
  cart: persistReducer(cartPerisitConfig, cartSlice),
  wishList: wishListSlice,
  auth: persistReducer(authtPerisitConfig, authSlice),
  placeOrder
});

export const store = configureStore({
  reducer: rootReducer,
});
export const persistor = persistStore(store);
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;
