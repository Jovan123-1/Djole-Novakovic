import React from "react";
import { Product, ProductProps } from "@/Pages/Products";
import ProductCard from "@/Components/ProductCard";

export default ({ products }: ProductProps) => {
    if (!products || products.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
                <p className="text-base font-semibold text-slate-700">
                    Trenutno nema proizvoda za prikaz.
                </p>
                <p className="mt-1 text-sm text-slate-500">
                    Pokušajte da izmenite filtere ili izaberete drugu kategoriju.
                </p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product: Product) =>
                product.is_active ? (
                    <ProductCard key={product.id} product={product} />
                ) : null
            )}
        </div>
    );
};
