import { useCallback } from "react";
import { Category } from "@components/eCommerce";

import Loading from "@components/feedback/Loading/Loading";
import { GridList, Heading } from "@components/commen";

import useCategories from "@hooks/useCategories";

const Categories = () => {
  const { loading, error, records } = useCategories()

  const renderItem = useCallback((record: typeof records[0]) => (
    <Category {...record} />
  ), []);

  return (<>   <Heading title="categories" />

    <Loading loading={loading}
      error={error}
      type="categories">
      <GridList records={records}
        renderItem={renderItem} />
    </Loading>
  </>


  );
};

export default Categories;
