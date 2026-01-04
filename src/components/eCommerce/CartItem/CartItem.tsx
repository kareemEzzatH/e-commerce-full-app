import { Form, Button } from "react-bootstrap";
import type { Product } from "models/Product";
import ProductInfo from "@components/eCommerce/ProductInfo/ProductInfo";
import styles from "./style.module.css";

const { cartItem, cartItemSelection } = styles;

type TCartitem = Product & {
  changeItemQuantity: (id: number, quntity: number) => void;
  removeItemHandler: (id: number) => void;
};

const CartItem = ({
  id,
  img,
  price,
  quntity,
  title,
  max,
  changeItemQuantity,
  removeItemHandler
}: TCartitem) => {
  function changeItemQuantityHandler(event: React.ChangeEvent<HTMLSelectElement>) {
    const quntity = +event.target.value;
    changeItemQuantity(id, quntity);
  }
  return (
    <div className={cartItem}>
      <ProductInfo title={title} price={price} img={img} direction="column" >

  <Button
            variant="secondary"
            style={{ color: "white" }}
            className="mt-auto"
            onClick={() => removeItemHandler(id)}
          >
            Remove
          </Button>


      </ProductInfo>



      <div className={cartItemSelection}>
        <span className="d-block mb-1">Quantity</span>
        <Form.Select aria-label="Default select example" value={quntity} onChange={changeItemQuantityHandler}>
          {Array(max)
            .fill(0)
            .map((_, idx) => {
              const quntity = ++idx;
              return (
                <option value={quntity} key={quntity}>
                  {quntity}
                </option>
              );
            })}
        </Form.Select>
      </div>
    </div>
  );
};

export default CartItem;
