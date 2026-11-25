import React from "react";
import { Product } from "@/Pages/Products";
import IconButton from "./iconButtons";

interface ProductCardProps {
    product: Product;
    onSelect?: (product: Product) => void;
    className?: string;
}

export default function ProductCard({
    product,
    onSelect,
    className = "",
}: ProductCardProps) {
    const inStock = product.stock_quantity > 0;
    if (!product.image_url) {
        product.image_url = "/images/placeholder-product.png";
    }
    return (
        <div
            onClick={() => onSelect?.(product)}
            className={`group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition-all duration-200 hover:border-blue-500/40 hover:shadow-md ${onSelect ? "cursor-pointer" : ""
                } ${className}`}
        >
            <div>
                <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-xl bg-slate-50 p-3">
                    <img
                        src={product.image_url}
                        alt={product.name}
                        className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                </div>

                <div className="mt-3 flex items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-slate-400">
                        Šifra: {product.sku}
                    </span>
                    <span
                        className={`rounded-full px-2 py-0.5 font-semibold ${inStock
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-rose-50 text-rose-700"
                            }`}
                    >
                        {inStock ? "Na stanju" : "Nema na stanju"}
                    </span>
                </div>

                <h3 className="mt-1.5 line-clamp-2 text-sm font-bold leading-snug text-slate-900 group-hover:text-blue-600 transition-colors">
                    {product.name}
                </h3>

                {product.description && (
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500">
                        {product.description}
                    </p>
                )}
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                <IconButton
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold border border-blue-600 shadow-sm hover:shadow-md transition-all duration-200"
                    text="+ Dodaj u korpu"
                ></IconButton>
                <div>
                    <span className="block text-[11px] font-medium text-slate-400">
                        Cena
                    </span>
                    <span className="text-base font-extrabold text-blue-600">
                        {Number(product.price).toLocaleString("sr-RS")} RSD
                    </span>
                </div>
            </div>
        </div>
    );
}