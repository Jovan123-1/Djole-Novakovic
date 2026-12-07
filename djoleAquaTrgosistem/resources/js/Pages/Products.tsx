import React from "react";
import Header from "@/Layouts/header";
import Footer from "@/Layouts/Footer";
import { Kategorija } from "@/Components/CategoryGrid";
import ProductMain from "@/Layouts/ProductMain";

export interface Product {
    id: number;
    category_id: number;
    sku: string;
    name: string;
    brand: string | null;
    material: string | null;
    dimensions: string | null;
    is_set: boolean;
    description: string | null;
    price: number;
    unit: string;
    warranty_months: number;
    image_url: string;
    stock_quantity: number;
    is_active: boolean;
}

export interface ProductProps {
    subcategory?: Kategorija;
    products: Product[];
}

export default ({ subcategory, products }: ProductProps) => {
    return (
        <div className="flex min-h-screen flex-col bg-slate-50/70 text-slate-800 antialiased">
            <Header />
            <div className="flex-1">
                <ProductMain
                    subcategory={subcategory}
                    products={products}
                />
            </div>
            <Footer />
        </div>
    );
};
