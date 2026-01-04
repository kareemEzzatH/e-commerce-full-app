import { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./style.module.css"
type THeaderCouterProps={
    totalQuantity:number,
    svg:React.ReactNode,
    to:string,
    title:string
}

const HeaderCounter = ({totalQuantity,svg,to,title}:THeaderCouterProps) => {
    const navigate = useNavigate();
    const [isAnimate, setIsAnimate] = useState(false);
    const quantityStyle = `${styles.totalNum} ${isAnimate ?styles.pumpAnimate : ""}`;

    useEffect(() => {
      if (!totalQuantity) {
        return;
      }
      setIsAnimate(true);

      const debounce = setTimeout(() => {
        setIsAnimate(false);
      }, 300);

      return () => clearTimeout(debounce);
    }, [totalQuantity]);

    return (
      <div className={styles.container} onClick={() => navigate(to)}>
        <div className={styles.iconWrapper}>
          {svg}
          {totalQuantity > 0 && (
            <div className={quantityStyle}>{totalQuantity}</div>
          )}
        </div>
        <h3>{title}</h3>
      </div>
    );
}

export default HeaderCounter
