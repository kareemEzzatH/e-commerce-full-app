import { useEffect } from "react";
import { actGetWishList, productsFullFillCleanUp } from "@store/WishList/wishListSlice";
import { useAppDispatch, useAppSelector } from "../store/hooks";

const useWishList = () => {
    const dispatch=useAppDispatch()
    const cartitems = useAppSelector((state) => state.cart.items);

    const {loading,error,productsFullFill} = useAppSelector((state) => state.wishList);
    const productsFullInfo=productsFullFill.map((product)=>{
      return {...product,
        quntity:cartitems[product.id]??0,
        isLiked:true,
        isAuth:true
      }


    })
    useEffect(()=>{
      const promise=dispatch(actGetWishList("productsFullInfo"))
      return ()=>{
        promise.abort()
          dispatch(productsFullFillCleanUp())}
    },[dispatch])

return {loading,error,productsFullInfo}
}

export default useWishList
