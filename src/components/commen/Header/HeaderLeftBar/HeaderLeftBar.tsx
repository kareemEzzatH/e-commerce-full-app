import { useAppSelector } from "@store/hooks"
import HeaderCounter from "../HeaderCounter/HeaderCounter"
import WhishListIcon from "../../../../assets /wish-list.svg?react"
import CartIcone from "../../../../assets /cart.svg?react"
import { getCartTotalQuantitySelector } from "@store/Cart/selectors"
import styles from "./style.module.css"

const HeaderLeftBar = () => {
    const whishListTotalQuantity=useAppSelector((state)=>state.wishList.itemsId.length)
    const cartTotalQuantity=useAppSelector(getCartTotalQuantitySelector)
  return (
    <div className={styles.headerLeftBar}>
        <HeaderCounter title="wishList"
         to="wish-list"
          totalQuantity={whishListTotalQuantity}
          svg={<WhishListIcon/>}/>
        <HeaderCounter title="Cart"
         to="cart"
          totalQuantity={cartTotalQuantity}
          svg={<CartIcone />}/>
    </div>
  )
}

export default HeaderLeftBar
