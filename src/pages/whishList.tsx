import { useCallback } from "react";
import ProductCard from "@components/eCommerce/Product/ProductCard";


import type { Product as ProductType } from "models/Product";
import { GridList, Heading } from "@components/commen";
import Loading from "@components/feedback/Loading/Loading";
import useWishList from "@hooks/useWishList";
import { LottieHandler } from "@components/feedback";



const WhishList = () => {

  const { loading, error, productsFullInfo } = useWishList()

  const renderItem = useCallback((record: ProductType) => (
    <ProductCard {...record} />
  ), []);

  return (
    <>
      <Heading title="Wish List" />
      {productsFullInfo && productsFullInfo.length === 0 && <LottieHandler type="empty" message="your wish list is empty" />}

      <Loading loading={loading}
        error={error}
        type="products">
        <GridList records={productsFullInfo as ProductType[]}
          renderItem={renderItem} />

      </Loading>
    </>


  );
};

export default WhishList;
