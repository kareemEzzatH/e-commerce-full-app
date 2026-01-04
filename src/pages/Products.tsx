import { useCallback } from "react";
import ProductCard from "@components/eCommerce/Product/ProductCard";

import type { Product as ProductType } from "models/Product";
import { GridList, Heading } from "@components/commen";

import Loading from "@components/feedback/Loading/Loading";
import useProducts from "@hooks/useProducts";





const Products = () => {
  const { prefix, loading, error, productsFullInfo } = useProducts()

  const renderItem = useCallback((record: ProductType) => (
    <ProductCard {...record} />
  ), []);

  return (
    <>
      <Heading title={`${prefix} products`} />


      <Loading loading={loading}
        error={error}
        type="products"
      >
        <GridList records={productsFullInfo as ProductType[]}
          renderItem={renderItem} />

      </Loading>
    </>


  );
};

export default Products;
