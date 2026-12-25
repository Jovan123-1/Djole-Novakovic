import React from "react";
import CategoryGrid from "./CategoryGrid";
import { Kategorija } from "@/types/models";

interface SubCategoryGridProps {
    categoryId: number;
    categoryName: string;
    subcategories: Kategorija[];
    onBack?: () => void;
    className?: string;
    onShopClick: (subcategory: Kategorija) => void;
}

const filter = (subcategories: Kategorija[], categoryId: number): Kategorija[] => {
    return subcategories.filter((sub) => sub.parent_id === categoryId);
};

export default function SubCategoryGrid({
    categoryId,
    subcategories,
    className = "",
    categoryName,
    onBack,
    onShopClick
}: SubCategoryGridProps) {
    const filteredCategories = filter(subcategories, categoryId);

    return (
        <div className={`w-full ${className}`}>
            <div className="mb-4 flex flex-wrap items-center gap-3 sm:gap-4">
                <button
                    type="button"
                    onClick={onBack}
                    className="cursor-pointer rounded-xl border border-blue-600 bg-blue-600 px-3 py-1.5 text-xs font-medium text-white shadow-sm transition-colors duration-200 hover:bg-blue-700 hover:shadow-md sm:text-sm"
                >
                    Nazad
                </button>
                <h2 className="text-lg font-bold text-gray-800 sm:text-xl">{categoryName}</h2>
            </div>

            <CategoryGrid
                categories={filteredCategories}
                className=""
                CategoryClick={onShopClick}
            />
        </div>
    );
}