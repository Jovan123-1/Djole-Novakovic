import React from "react";
import CategoryGrid, { Kategorija } from "./CategoryGrid";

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
            <div className="flex items-center gap-4 mb-4">
                <button
                    type="button"
                    onClick={onBack}
                    className="px-3 py-1.5 text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white border border-blue-600 shadow-sm hover:shadow-md duration-200 transition-colors cursor-pointer rounded-xl"
                >
                    Nazad
                </button>
                <h2 className="text-xl font-bold text-gray-800">{categoryName}</h2>
            </div>

            <CategoryGrid
                categories={filteredCategories}
                className="grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4"
                CategoryClick={onShopClick}
            />
        </div>
    );
}