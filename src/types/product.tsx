export interface Rating {
            rate:number
        count:number
}
export interface Product{
    "id":number | string
    "name":string
    "price":number
    "description":string
    "image":string
    "inStock":number
    "rating":rating
}