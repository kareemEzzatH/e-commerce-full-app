import { Heading } from "@components/commen/index";

import CartSubTotalPrice from "@components/eCommerce/CartItem/CartSubTotalPrice/CartSubTotalPrice";
import Loading from "@components/feedback/Loading/Loading";

import CartItemList from "@components/eCommerce/CartItemList/CartItemList";
import useCart from "@hooks/useCart";
import { LottieHandler } from "@components/feedback";
import { useEffect } from "react";
import { cleanup } from "@store/Orders/placeOrderSlice";

const Cart = () => {
  const { cart, products, changeItemQuantity, removeItemHandler, accessToken,orderStatus,dispatch } = useCart()
  useEffect(()=>{
    return ()=>{
      dispatch(cleanup())
    }
  },[])


  return (
    <Loading loading={cart.loading} error={cart.error} type="cart">
      <Heading title="Cart" />
      {products && products.length ? (
        <>
          <CartItemList
            products={products}
            changeItemQuantity={changeItemQuantity}
            removeItemHandler={removeItemHandler}
          />
          <CartSubTotalPrice products={products} accessToken={accessToken} />
        </>
      ) : orderStatus==="succeeded"?(<LottieHandler type="success" message="your order is added"/>):(
        <LottieHandler type="empty" message="your cart is empty" />
      )}
    </Loading>
  );
};

export default Cart;
