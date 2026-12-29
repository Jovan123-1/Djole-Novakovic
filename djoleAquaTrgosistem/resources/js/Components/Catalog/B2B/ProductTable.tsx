import React, { useState } from "react"
import { Kategorija } from "@/types/models";
import { PageProps } from "@/types";
import { usePage } from "@inertiajs/react";
import { router } from "@inertiajs/react";
type ProductTableProps = PageProps & {
    cate: Kategorija[]
    subcate: Kategorija[]
}

export default () => {
    const { cate = [], subcate = [] } = usePage<ProductTableProps>().props
    const [filteredSub, setFilteredSub] = useState<Kategorija[]>([])
    const [activeCategoryName, setActiveCategoryName] = useState<string>("")
    const [category, setCategory] = useState(true)

    const handleShopClick = (subcategory: Kategorija) => {
        router.visit(route('b2b.products.byCategory', subcategory.slug));
    };

    return (
        <div className="w-full px-4 sm:px-6 lg:px-8 py-4">
            {category ? (
                <div className="w-11/12 mx-auto bg-white border border-gray-200 rounded-xl overflow-hidden divide-y divide-gray-200">
                    {cate.map((x: Kategorija) => (
                        x.is_active && (
                            <div
                                key={x.id}
                                onClick={() => {
                                    setFilteredSub(subcate.filter((y: Kategorija) => y.parent_id === x.id))
                                    setActiveCategoryName(x.name)
                                    setCategory(false)
                                }}
                                className="group w-full flex items-center justify-between px-5 py-4 cursor-pointer hover:bg-gray-50 transition-colors"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 shrink-0 flex items-center justify-center rounded-lg bg-gray-50 border border-gray-100 p-1.5">
                                        <img
                                            src={x.image_url ? x.image_url : ""}
                                            alt={x.name}
                                            className="w-full h-full object-contain"
                                        />
                                    </div>
                                    <h1 className="text-base font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">
                                        {x.name}
                                    </h1>
                                </div>
                                <span className="text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all text-lg">
                                    →
                                </span>
                            </div>
                        )
                    ))}
                </div>
            ) : (
                <div className="w-11/12 mx-auto">
                    <div className="flex items-center justify-between mb-3">
                        <button
                            onClick={() => setCategory(true)}
                            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:text-blue-600 transition-colors"
                        >
                            ← Nazad na kategorije
                        </button>
                        {activeCategoryName && (
                            <span className="text-sm font-semibold text-gray-500">
                                {activeCategoryName}
                            </span>
                        )}
                    </div>

                    <div className="w-full bg-white border border-gray-200 rounded-xl overflow-hidden divide-y divide-gray-200">
                        {filteredSub.map((y: Kategorija) => (
                            y.is_active && (
                                <div
                                    key={y.id}
                                    onClick={() => handleShopClick(y)}
                                    className="group w-full flex items-center justify-between px-5 py-4 cursor-pointer hover:bg-gray-50 transition-colors"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 shrink-0 flex items-center justify-center rounded-lg bg-gray-50 border border-gray-100 p-1.5">
                                            <img
                                                src={y.image_url ? y.image_url : ""}
                                                alt={y.name}
                                                className="w-full h-full object-contain"
                                            />
                                        </div>
                                        <h1 className="text-base font-medium text-gray-800 group-hover:text-blue-600 transition-colors">
                                            {y.name}
                                        </h1>
                                    </div>
                                    <span className="text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all text-lg">
                                        →
                                    </span>
                                </div>
                            )
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}