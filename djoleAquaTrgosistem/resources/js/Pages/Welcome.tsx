import React, { useState, useEffect } from 'react';
import { router } from '@inertiajs/react';
import Header from '@/Layouts/header';
import Baner from '@/Components/Baner';
import CategoryGrid, { Kategorija } from '@/Components/CategoryGrid';
import SubCategoryGrid from '@/Components/SubCategoryGrid';

interface WelcomeProps {
    categories: Kategorija[];
    subcategories: Kategorija[];
    initialCategory?: Kategorija | null;
}

export default function Welcome({
    categories,
    subcategories,
    initialCategory = null,
}: WelcomeProps) {
    const [selectedCategory, setSelectedCategory] = useState<Kategorija | null>(initialCategory);

    useEffect(() => {
        setSelectedCategory(initialCategory);
    }, [initialCategory]);

    const handlerClick = (kategorija: Kategorija) => {
        setSelectedCategory(kategorija);
    };

    const handleBack = () => {
        setSelectedCategory(null);
        if (window.location.pathname !== '/') {
            router.visit('/', { preserveScroll: true });
        }
    };

    const handleShopClick = (subcategory: Kategorija) => {
        router.visit(`/proizvodi/${subcategory.slug}`);
    };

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