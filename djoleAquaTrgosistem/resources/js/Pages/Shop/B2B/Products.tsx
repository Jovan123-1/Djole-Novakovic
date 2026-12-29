import React from "react";
import Header from "@/Layouts/Header";
import Footer from "@/Layouts/Footer";
import ProductFilters from "@/Components/Catalog/ProductFilters";
import ProductList from "@/Components/Catalog/B2B/ProductList";
import { ActiveFilters, FilterOptions, Kategorija, Proizvod } from "@/types/models";

type B2BProductsPageProps = {
    subcategory: Kategorija;
    products: Proizvod[];
    filterOptions: FilterOptions;
    activeFilters: ActiveFilters;
};

export default ({
    subcategory,
    products = [],
    filterOptions,
    activeFilters,
}: B2BProductsPageProps) => {
    return (
        <div className="min-h-screen flex flex-col bg-slate-50">
            <Header />

            <main className="flex-1 w-full px-4 sm:px-6 lg:px-8 py-6">
                <div className="w-11/12 mx-auto flex flex-col lg:flex-row gap-6 items-start">
                    <div className="w-full lg:w-64 shrink-0 lg:sticky lg:top-6">
                        <ProductFilters
                            isb2b={true}
                            slug={subcategory.slug}
                            options={filterOptions}
                            initialFilters={activeFilters}
                        />
                    </div>

                    <div className="w-full flex-1 min-w-0">
                        <ProductList products={products} />
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};