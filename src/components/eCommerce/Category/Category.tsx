import { Link } from "react-router-dom";
import type { Category as CategoryType } from "models/Category";
import { useAppDispatch } from "../../../store/hooks";
import { getProductsByPrefix } from "@store/Products/productSlice";
import styles from "./style.module.css";

const { categoryCard, categoryImg, categoryTitle } = styles;

const Category = (category: CategoryType) => {
  const dispatch = useAppDispatch();

  return (
    <Link
      onClick={() => dispatch(getProductsByPrefix(category.prefix as string))}
      to={`/products/${category.prefix}`}
    >
      <div className={categoryCard}>
        <div className={categoryImg}>
          <img
            src={category.img}
            alt=""
            style={{ width: "200px", height: "200px" }}
          />
        </div>
        <h4 className={categoryTitle}>{category.title}</h4>
      </div>
    </Link>
  );
};

export default Category;
