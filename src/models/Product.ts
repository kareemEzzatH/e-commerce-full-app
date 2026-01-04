export interface Product{
    id:number,
    title:string,
    price:number,
    cat_prefix:string,
    img:string,
    quntity?:number,
    max:number,
    isLiked?:boolean,
    isAuth?:boolean
}
