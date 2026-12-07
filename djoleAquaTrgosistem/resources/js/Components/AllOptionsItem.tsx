import React, { useState, useEffect, useRef } from "react";
import { router } from "@inertiajs/react";
import { Kategorija } from "./CategoryGrid";

interface AllItemProps {
    category: Kategorija;
    subcategory: Kategorija[];
    onCloseMenu?: () => void;
}

export default function AllOptionsItem({ category, subcategory, onCloseMenu }: AllItemProps) {
    const [subDivOpen, setSubDivOpen] = useState(false);
    const itemWrapperRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            const target = e.target as Node;
            if (itemWrapperRef.current && !itemWrapperRef.current.contains(target)) {
                setSubDivOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleSubClick = (slug: string) => {
        setSubDivOpen(false);
        onCloseMenu?.();
        router.visit(`/proizvodi/${slug}`);
    };

    const handleCategoryClick = () => {
        if (subcategory.length === 0) {
            onCloseMenu?.();
            router.visit(`/${category.slug}`);
            return;
        }
        setSubDivOpen((prev) => !prev);
    };

    return (
        <div ref={itemWrapperRef} className="flex flex-col">
            <button
                type="button"
                onClick={handleCategoryClick}
                className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs font-semibold transition-all duration-150 ${subDivOpen
                        ? "bg-blue-600 text-white shadow-xs"
                        : "text-slate-700 hover:bg-slate-100 hover:text-blue-700"
                    }`}
            >
                <span className="truncate pr-2">{category.name}</span>

                {subcategory.length > 0 && (
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        className={`h-4 w-4 shrink-0 transition-transform duration-200 ${subDivOpen ? "rotate-180 text-white" : "text-slate-400"
                            }`}
                    >
                        <path
                            fillRule="evenodd"
                            d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z"
                            clipRule="evenodd"
                        />
                    </svg>
                )}
            </button>

            {subDivOpen && subcategory.length > 0 && (
                <div className="mt-1 ml-2.5 flex flex-col gap-1 border-l-2 border-blue-200 pl-2.5 py-1">
                    <button
                        type="button"
                        onClick={() => {
                            setSubDivOpen(false);
                            onCloseMenu?.();
                            router.visit(`/${category.slug}`);
                        }}
                        className="w-full cursor-pointer rounded-lg px-2.5 py-1.5 text-left text-[11px] font-bold text-blue-600 transition-colors hover:bg-blue-50"
                    >
                        Sve iz kategorije {category.name} →
                    </button>

                    {subcategory.map((s: Kategorija) => (
                        <button
                            key={s.id}
                            type="button"
                            onClick={() => handleSubClick(s.slug)}
                            className="w-full cursor-pointer rounded-lg px-2.5 py-1.5 text-left text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
                        >
                            {s.name}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}