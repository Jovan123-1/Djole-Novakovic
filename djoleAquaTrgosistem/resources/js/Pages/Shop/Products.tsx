import React from "react";
import Header from "@/Layouts/Header";
import Footer from "@/Layouts/Footer";
import ProductMain from "@/Components/Catalog/ProductMain";
import { ProductProps, FilterOptions, ActiveFilters } from "@/types/models";

export type {
    JedinicaMere,
    PoreskaStopa,
    Proizvodjac,
    ArtikalBarkod,
    Product,
    ProductProps,
    FilterOptions,
    ActiveFilters,
} from "@/types/models";

interface ProductsPageProps extends ProductProps {
    filterOptions: FilterOptions;
    activeFilters: ActiveFilters;
}

export default ({
    subcategory,
    products,
    filterOptions,
    activeFilters,
}: ProductsPageProps) => {
    return (
        <div className="flex min-h-screen flex-col bg-slate-50/70 text-slate-800 antialiased">
            <Header />
            <div className="flex-1">
                <ProductMain
                    subcategory={subcategory}
                    products={products}
                    filterOptions={filterOptions}
                    activeFilters={activeFilters}
                />
            </div>
            <Footer />
        </div>
    );
};