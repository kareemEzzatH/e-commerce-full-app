
import { useCallback, useEffect } from "react";

import { useAppDispatch, useAppSelector } from "@store/hooks";
import {
  actGetProductsByItems,
  cartProductsFullInfoCleanUp,
  changeQuantityOfItem,
  removeItem,
} from "@store/Cart/cartSlice";

const useCart = () => {
    const dispatch = useAppDispatch();
    useEffect(() => {
      const promis=dispatch(actGetProductsByItems());
      return ()=>{
        promis.abort()
        dispatch(cartProductsFullInfoCleanUp())
      }
    }, [dispatch]);
    const cart = useAppSelector((state) => state.cart);
    const {accessToken}=useAppSelector((state)=>state.auth)
    const orderStatus=useAppSelector((state)=>state.placeOrder.loading)
    const products = cart.produtsFullInfo.map((el) => ({
      ...el,
      quntity: cart.items[el.id],
    }));
    const changeItemQuantity = useCallback(
      (id: number, quntity: number) => {
        dispatch(changeQuantityOfItem({ id, quntity }));
      },
      [dispatch]
    );
    const removeItemHandler = useCallback(
      (itemId: number) => {
        dispatch(removeItem(itemId));
      },
      [dispatch]
    );
    return{products,changeItemQuantity,removeItemHandler,cart,accessToken,orderStatus,dispatch}
}

export default useCart
