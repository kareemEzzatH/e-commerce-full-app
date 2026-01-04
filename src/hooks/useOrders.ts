import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@store/hooks";
import type { Product } from "models/Product";
import { actGetOrderList, cleanup } from "@store/Orders/placeOrderSlice";

const useOrders = () => {
  const [show, setShow] = useState(false);
  const [selectedProducts, setSelectedProducts] = useState<Product[]>([]);
  const dispatch = useAppDispatch();
  const { loading, orderList, error } = useAppSelector(
    (state) => state.placeOrder
  );
  const handleClose = () => {
    setShow(false);
    setSelectedProducts([]);
  };
  const handleSelectedProducts = (id: number) => {
    const productDetails = orderList.find((order) => order.id === id);
    const newItems = productDetails?.items ?? [];

    setShow(true);
    setSelectedProducts(newItems);
  };

  useEffect(() => {
    const promise = dispatch(actGetOrderList());
    return () => {
      promise.abort();
      dispatch(cleanup())
    };
  }, [dispatch]);
  return {
    show,
    selectedProducts,
    loading,
    error,
    orderList,
    handleClose,
    handleSelectedProducts,
  };
};

export default useOrders;
