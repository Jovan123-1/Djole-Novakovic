import React from "react";
import { Product } from "@/Pages/Products";
import IconButton from "./iconButtons";

interface ProductCardProps {
    product: Product;
    onSelect?: (product: Product) => void;
    onAddToCart?: (product: Product) => void;
    className?: string;
}

export default function ProductCard({
    product,
    onSelect,
    onAddToCart,
    className = "",
}: ProductCardProps) {
    const inStock = product.stock_quantity > 0;
    const imageSrc = product.image_url || "/images/placeholder-product.png";

    return (
        <div
            onClick={() => onSelect?.(product)}
            className={`group flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition-all duration-200 hover:border-blue-500/40 hover:shadow-md ${
                onSelect ? "cursor-pointer" : ""
            } ${className}`}
        >
            <div>
                <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-xl bg-slate-50 p-3">
                    <img
                        src={imageSrc}
                        alt={product.name}
                        className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    />

                    {product.is_set && (
                        <span className="absolute left-2.5 top-2.5 rounded-full bg-blue-600 px-2.5 py-0.5 text-[11px] font-bold text-white shadow-sm">
                            Set
                        </span>
                    )}

                    {product.warranty_months >= 24 && (
                        <span className="absolute right-2.5 top-2.5 rounded-full bg-slate-900/75 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-sm">
                            {Math.floor(product.warranty_months / 12)} god. garancije
                        </span>
                    )}
                </div>

                <div className="mt-3 flex items-center justify-between gap-2 text-xs">
                    <span className="truncate font-semibold uppercase tracking-wide text-blue-600">
                        {product.brand || "Aqua Trgosistem"}
                    </span>
                    <span
                        className={`shrink-0 rounded-full px-2 py-0.5 font-semibold ${
                            inStock
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-rose-50 text-rose-700"
                        }`}
                    >
                        {inStock ? "Na stanju" : "Nema na stanju"}
                    </span>
                </div>

                <h3 className="mt-1.5 line-clamp-2 text-sm font-bold leading-snug text-slate-900 transition-colors group-hover:text-blue-600">
                    {product.name}
                </h3>

                <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500">
                    <span className="text-slate-400">Šifra: {product.sku}</span>
                    {product.dimensions && (
                        <span className="rounded bg-slate-100 px-1.5 py-0.5 font-medium text-slate-700">
                            {product.dimensions}
                        </span>
                    )}
                    {product.material && (
                        <span className="rounded bg-slate-100 px-1.5 py-0.5 font-medium text-slate-600">
                            {product.material}
                        </span>
                    )}
                </div>

                {product.description && (
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-500">
                        {product.description}
                    </p>
                )}
            </div>

            <div className="mt-4 flex items-end justify-between gap-2 border-t border-slate-100 pt-3">
                <div>
                    <span className="block text-[11px] font-medium text-slate-400">
                        Cena
                    </span>
                    <div className="flex items-baseline gap-1">
                        <span className="text-base font-extrabold text-blue-600">
                            {Number(product.price).toLocaleString("sr-RS")} RSD
                        </span>
                        {product.unit && product.unit !== "kom" && (
                            <span className="text-[11px] font-medium text-slate-400">
                                /{product.unit}
                            </span>
                        )}
                    </div>
                </div>

                <IconButton
                    iconSrc="/images/icons/shopping-cart.png"
                    iconClassName="brightness-0 invert"
                    className="shrink-0 border border-blue-600 bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:bg-blue-700 hover:shadow-md"
                    text="Korpa"
                    onClick={() => {
                        onAddToCart?.(product);
                    }}
                />
            </div>
        </div>
    );
}
