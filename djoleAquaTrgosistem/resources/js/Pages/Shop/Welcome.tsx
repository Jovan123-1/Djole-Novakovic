import React, { useState, useEffect } from 'react';
import { router, usePage } from '@inertiajs/react';
import { PageProps } from '@inertiajs/core';
import Header from '@/Layouts/Header';
import Footer from '@/Layouts/Footer';
import Baner from '@/Components/Catalog/Baner';
import CategoryGrid from '@/Components/Catalog/CategoryGrid';
import SubCategoryGrid from '@/Components/Catalog/SubCategoryGrid';
import { Kategorija } from '@/types/models';

type WelcomeProps = PageProps & {
    cate?: Kategorija[];
    subcate?: Kategorija[];
    initialCategory?: Kategorija | null;
};

export default function Welcome() {
    const {
        cate = [],
        subcate = [],
        initialCategory = null,
    } = usePage<WelcomeProps>().props;

    const [selectedCategory, setSelectedCategory] = useState<Kategorija | null>(
        initialCategory
    );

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
        <div className="flex min-h-screen flex-col bg-slate-50/70 text-slate-800 antialiased">
            <Header />
            <main className="w-full flex-1 px-3 py-5 sm:px-6 sm:py-6 lg:px-12 xl:px-[100px] 2xl:px-[140px]">
                <Baner />
                {!selectedCategory && (
                    <CategoryGrid
                        CategoryClick={handlerClick}
                        categories={cate}
                        className="mt-6 sm:mt-10"
                    />
                )}
                {selectedCategory && (
                    <SubCategoryGrid
                        categoryId={selectedCategory.id}
                        categoryName={selectedCategory.name}
                        onBack={handleBack}
                        subcategories={subcate}
                        className="mt-6 sm:mt-10"
                        onShopClick={handleShopClick}
                    />
                )}
            </main>
            <Footer />
        </div>
    );
}