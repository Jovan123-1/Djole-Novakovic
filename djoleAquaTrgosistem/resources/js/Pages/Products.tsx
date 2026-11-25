import React from "react";
import Header from "@/Layouts/header";
import { Kategorija } from "@/Components/CategoryGrid";
import ProductMain from "@/Layouts/ProductMain";
export interface Product {
    id: number;
    category_id: number;
    sku: string;
    name: string;
    description: string | null;
    price: number;
    image_url: string;
    stock_quantity: number;
    is_active: boolean;
}

export interface ProductProps {
    subcategory?: Kategorija;
    products: Product[]
}

export default ({ subcategory, products }: ProductProps) => {
    console.log(products)
    return (

        <div className="min-h-screen bg-slate-50/70 text-slate-800 antialiased">
            <Header />
            <ProductMain
                subcategory={subcategory}
                products={products}
            ></ProductMain>
        </div>
    )

}