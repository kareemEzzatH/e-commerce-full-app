import { useParams } from "react-router-dom";
import { useAppSelector } from "../store/hooks";
import { productsRecordCleanUp } from "@store/Products/productSlice";
import { useEffect } from "react";
import { useAppDispatch } from "../store/hooks";

const useProducts = () => {
  const{accessToken}=useAppSelector((state)=>state.auth)
    const { prefix } = useParams();
    const dispatch=useAppDispatch()
    const whishListItems=useAppSelector((state)=>state.wishList.itemsId)


    const cartitems = useAppSelector((state) => state.cart.items);
    const {loading,error,records} = useAppSelector((state) => state.Products);
    const productsFullInfo=records.map((product)=>{
      return {...product,
        quntity:cartitems[product.id]??0,
        isLiked:whishListItems.includes(product.id),
        isAuth:accessToken?true:false
      }


    })
    useEffect(()=>{
      return ()=>{
        dispatch(productsRecordCleanUp())}
    },[])
    return {prefix,loading,error,productsFullInfo}
}

export default useProducts
