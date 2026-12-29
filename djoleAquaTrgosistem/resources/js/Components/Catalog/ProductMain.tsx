import React, { useState } from "react";
import { ProductProps, FilterOptions, ActiveFilters } from "@/types/models";
import IconButton from "@/Components/UI/IconButton";
import ProductsGrid from "./ProductsGrid";
import ProductFilters from "./ProductFilters";
import { router } from "@inertiajs/react";

interface ProductMainProps extends ProductProps {
    filterOptions: FilterOptions;
    activeFilters: ActiveFilters;
}

export default ({
    subcategory,
    products,
    filterOptions,
    activeFilters,
}: ProductMainProps) => {
    const [filtersOpen, setFiltersOpen] = useState(false);

    const OnClick = () => {
        if (window.history.length > 1) {
            window.history.back();
        } else {
            router.visit("/");
        }
    };

    return (
        <div className="bg-slate-50 text-slate-900">
            <div className="w-full px-3 py-5 sm:px-6 sm:py-6 lg:px-12 xl:px-[100px] 2xl:px-[140px]">
                <div className="mb-5 sm:mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4 shadow-sm">
                    <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                        <IconButton
                            text="< Nazad"
                            onClick={OnClick}
                            className="shrink-0 rounded-lg border border-blue-600 bg-blue-600 px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-blue-700 hover:shadow-md"
                        />
                        <h1 className="truncate text-lg font-bold tracking-tight text-slate-900 sm:text-2xl">
                            {subcategory?.name}
                        </h1>
                    </div>

                    <IconButton
                        text={filtersOpen ? "Sakrij filtere" : "Filteri"}
                        iconSrc="/images/icons/menus.png"
                        onClick={() => setFiltersOpen((prev) => !prev)}
                        className="lg:hidden shrink-0 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-xs transition-all duration-200 hover:bg-slate-100 hover:text-blue-700"
                    />
                </div>

                <div className="flex flex-col gap-5 sm:gap-6 lg:flex-row lg:items-start">
                    <aside
                        className={`${filtersOpen ? "block" : "hidden"
                            } w-full shrink-0 lg:block lg:w-64 xl:w-72`}
                    >
                        <ProductFilters
                            isb2b={false}
                            slug={subcategory?.slug ?? ""}
                            options={filterOptions}
                            initialFilters={activeFilters}
                        />
                    </aside>

                    <div className="min-w-0 flex-1">
                        <ProductsGrid
                            subcategory={subcategory}
                            products={products}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};