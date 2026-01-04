import type { Product } from "./Product"

export type TOrderItem={
    id:number,
    userId:number,
    items:Product[],
    subTotalPrice:number,

}
