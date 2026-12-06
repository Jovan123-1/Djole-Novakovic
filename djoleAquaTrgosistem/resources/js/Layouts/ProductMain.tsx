import React from "react";
import { ProductProps } from "@/Pages/Products";
import IconButton from "@/Components/iconButtons";
import ProductsGrid from "@/Components/ProductsGrid";
import { router } from "@inertiajs/react";

export default ({ subcategory, products }: ProductProps) => {
    const OnClick = () => {
        router.visit('/');
    };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900">
            <div className="w-full py-6 pl-4 pr-4 sm:pl-6 sm:pr-8 lg:pr-[100px] xl:pr-[140px]">
                <div className="mb-6 flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-4">
                        <IconButton
                            text="< Nazad"
                            onClick={OnClick}
                            className="rounded-lg border border-blue-600 bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-blue-700 hover:shadow-md"
                        />
                        <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                            {subcategory?.name}
                        </h1>
                    </div>
                </div>

                <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
                    <aside className="w-full shrink-0 rounded-xl border border-slate-200 bg-white p-4 shadow-sm lg:w-72" />

                    <div className="min-w-0 flex-1">
                        <ProductsGrid products={products} />
                    </div>
                </div>
            </div>
        </div>
    );
};