import { memo, useEffect, useState } from "react";
import { Button, Modal, Spinner } from "react-bootstrap";
import type { Product } from "models/Product";
import { useAppDispatch } from "../../../store/hooks";
import { addToCart } from "@store/Cart/cartSlice";
import { actLikeToggle } from "@store/WishList/wishListSlice";
import Like from "../../../assets /like-svgrepo-com (2).svg?react";
import LikeFill from "../../../assets /like-svgrepo-com (1).svg?react";
import styles from "./style.module.css";
import ProductInfo from "../ProductInfo/ProductInfo";

const { productContainer, wishListBtn } = styles;

const ProductCard = memo((product: Product) => {
  const dispatch = useAppDispatch();

  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingDesabled, setIsLoadingDesabled] = useState(true);
 const [showModal, setShowModal] = useState(false);

  const currnetRemainingQuantity = product.max - (product.quntity ?? 0);
  const isOutOfStock = currnetRemainingQuantity <= 0 ? true : false;

  function handelAddToCart(productId: number) {
    dispatch(addToCart(productId));
    setIsLoadingDesabled(false);
  }

  function likeToggle(productId: number) {
    setIsLoading(true);
    if (product.isAuth) {
      dispatch(actLikeToggle(productId))
        .unwrap()
        .then(() => setIsLoading(false))
        .catch(() => setIsLoading(false));
    } else {
      setShowModal(true);
      setIsLoading(false);
    }
  }
  useEffect(() =>{

    if (isLoadingDesabled) {
      return;
    }

    const timer = setTimeout(() => {
      setIsLoadingDesabled(true);
    }, 300);

    return () => clearTimeout(timer);
  }, [isLoadingDesabled]);


  return (
    <>
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Login Required</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          You need to login first to add this item to your wishlist.
        </Modal.Body>
      </Modal>

      <div className={productContainer}>
        <ProductInfo title={product.title} price={product.price} img={product.img}  >

          <div className={wishListBtn} onClick={() => likeToggle(product.id)}>
            {isLoading ? <Spinner /> : product.isLiked ? <LikeFill /> : <Like />}
          </div>

          <p>
            {isOutOfStock ? "this item is out of stock" : currnetRemainingQuantity}
          </p>
          <Button
            variant="info"
            style={{ color: "white", width: "100%" }}
            onClick={() => handelAddToCart(product.id)}
            disabled={!isLoadingDesabled || isOutOfStock}

          >
            {!isLoadingDesabled ? (
              <>
                <Spinner animation="border" size="sm" /> loading...
              </>
            ) : (
              "Add to Cart"
            )}
          </Button>
        </ProductInfo>

      </div>
    </>
  );
});

export default ProductCard;
