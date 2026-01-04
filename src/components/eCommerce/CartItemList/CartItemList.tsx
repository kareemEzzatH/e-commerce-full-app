import type { Product } from "models/Product";
import CartItem from "../CartItem/CartItem";

type TCartItemListProps = {
  products: Product[];
  changeItemQuantity: (id: number, quntity: number) => void;
  removeItemHandler: (id: number) => void;
};

const CartItemList = ({
  products,
  changeItemQuantity,
  removeItemHandler
}: TCartItemListProps) => {
  const cartItems = products.map((el) => (
    <CartItem
      key={el.id}
      {...el}
      changeItemQuantity={changeItemQuantity}
      removeItemHandler={removeItemHandler}
    />
  ));

  return <div>{cartItems}</div>;
};

export default CartItemList;
