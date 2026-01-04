import type { Loading as LoadingType } from "models/Loading";
import { CartSkeleton } from "../index";
import { CategoriesSkeleton } from "../index";
import { ProductSkeleton } from "../index";
import { LottieHandler } from "../index";
const loadingType={
  cart:CartSkeleton,
  categories:CategoriesSkeleton,
  products:ProductSkeleton
}

type TLoadingProps = {
  loading: LoadingType;
  error: string | null;
  children: React.ReactNode;
  type?:keyof typeof loadingType;
};


const Loading = ({ loading, error, children ,type }: TLoadingProps) => {
const Component=loadingType[type!]
  if (loading === "pending") {
    return <div><Component/></div>;
  }
  if (loading === "failed") {
    return <div><LottieHandler type="error" message="network problem"/></div>;
  }
  if (loading === "succeeded") {
    return <div>{children}</div>;
  }


};

export default Loading;
