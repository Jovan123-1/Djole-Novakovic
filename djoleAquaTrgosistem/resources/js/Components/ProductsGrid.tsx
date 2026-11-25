import React from "react";
import { Product, ProductProps } from "@/Pages/Products";
import ProductCard from "@/Components/ProductCard";



export default ({ subcategory, products }: ProductProps) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {
                products.map((product: Product) => (
                    product.is_active && (<ProductCard
                        product={product}
                    />)
                )
                )
            }
        </div>
    )
}