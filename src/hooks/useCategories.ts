import { useAppSelector, useAppDispatch } from "../store/hooks";
import { useEffect } from "react";
import { actGetCategories, cleanUp } from "../store/Categories/categoriesSlice";


const useCategories = () => {
    const {loading,error,records} = useAppSelector((state) => state.categories);
    const dispatch = useAppDispatch();

    useEffect(() => {


       const promise= dispatch(actGetCategories());

      return ()=>{
        promise.abort()
        dispatch(cleanUp())
      }
    }, [dispatch]);
    return {loading,error,records}
}

export default useCategories
