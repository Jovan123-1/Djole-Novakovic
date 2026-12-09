import React from "react";

export interface Kategorija {
    id: number;
    name: string;
    slug: string;
    image_url: string;
    parent_id?: number;
    is_active?: boolean;
}

interface CategoryGridProps {
    categories?: Kategorija[];
    className: string;
    CategoryClick?: (category: Kategorija) => void;
}

export default function CategoryGrid({ categories = [], className = "", CategoryClick }: CategoryGridProps) {
    return (
        <div className={`grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5 ${className}`}>
            {categories.map((kategorija) => (
                kategorija.is_active && (
                    <div
                        key={kategorija.id}
                        className="group relative flex min-h-[140px] cursor-pointer items-end justify-between overflow-hidden rounded-2xl bg-slate-200/80 p-3 transition-all duration-200 hover:bg-slate-200 hover:shadow-sm sm:min-h-[180px] sm:p-4"
                        onClick={() => CategoryClick?.(kategorija)}
                    >
                        <img
                            src={kategorija.image_url}
                            alt={kategorija.name}
                            className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />

                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />

                        <div className="relative z-10 flex w-full items-end justify-between gap-2">
                            <span className="text-xs font-extrabold uppercase leading-tight tracking-wide text-white sm:text-sm">
                                {kategorija.name}
                            </span>

                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white transition-transform duration-200 group-hover:translate-x-0.5">
                                ›
                            </span>
                        </div>
                    </div>
                )
            )
            )
            }
        </div>
    );
}