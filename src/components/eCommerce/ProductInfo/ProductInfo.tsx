import styles from './style.module.css'
type TProductInfoProps = {
    title: string,
    price: number,
    direction?: 'row' | 'column',
    img: string,
    children?: React.ReactNode,
    style?: React.CSSProperties
    quantity?:number

}
const ProductInfo = ({ title, price, direction = 'row', img, children ,quantity,style}: TProductInfoProps) => {
    return (
        <>



            <div className={styles[`product-${direction}`]} style={style}>
                <div className={styles[`productImg-${direction}`]}>
                    <img src={img} alt="title" />
                </div>
                <div className={styles[`productInfo-${direction}`]}>
                    <h2>{title}</h2>
                    <h3>{price.toFixed(2)} EGP</h3>
                    {quantity&&(<h3>total quantity {quantity}</h3>)}
                    {children}
                </div>
            </div>
        </>

    );
};

export default ProductInfo;
