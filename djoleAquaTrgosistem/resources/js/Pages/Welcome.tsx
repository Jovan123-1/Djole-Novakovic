import React, { useState } from 'react';
import { router } from '@inertiajs/react';
import Header from '@/Layouts/header';
import Baner from '@/Components/Baner';
import CategoryGrid, { Kategorija } from '@/Components/CategoryGrid';
import SubCategoryGrid from '@/Components/SubCategoryGrid';

interface WelcomeProps {
    categories: Kategorija[];
    subcategories: Kategorija[];

}

export default function Welcome({ categories, subcategories }: WelcomeProps) {

    const [selectedCategory, setSelectedCategory] = useState<Kategorija | null>(null);
    const handlerClick = (kategorija: Kategorija) => {
        setSelectedCategory(kategorija);
    }
    const handleBack = () => {
        setSelectedCategory(null);
    };

    const handleShopClick = (subcategory: Kategorija) => {
        router.visit(`/proizvodi/${subcategory.slug}`, {
        })
    }

    return (
        <div className="min-h-screen bg-slate-50/70 text-slate-800 antialiased">
            <Header />
            <main className="w-full px-4 sm:px-8 lg:px-[100px] xl:px-[140px] py-6">
                <Baner />
                {!selectedCategory && (
                    <CategoryGrid
                        CategoryClick={handlerClick}
                        categories={categories}
                        className="mt-10"
                    />
                )}
                {selectedCategory && (
                    <SubCategoryGrid
                        categoryId={selectedCategory.id}
                        categoryName={selectedCategory.name}
                        onBack={handleBack}
                        subcategories={subcategories}
                        className="mt-10"
                        onShopClick={handleShopClick}
                    />
                )}
            </main>
        </div>
    );
}
