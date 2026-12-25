import React from "react";
import Header from "@/Layouts/Header";
import Footer from "@/Layouts/Footer";
import ProductMain from "@/Components/Catalog/ProductMain";
import { ProductProps } from "@/types/models";

export type {
    JedinicaMere,
    PoreskaStopa,
    Proizvodjac,
    ArtikalBarkod,
    Product,
    ProductProps,
} from "@/types/models";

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
