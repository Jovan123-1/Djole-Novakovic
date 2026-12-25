import React, { useState, useEffect, useRef } from "react";
import { Product } from "@/types/models";
import IconButton from "@/Components/UI/IconButton";
import { router } from "@inertiajs/react";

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
    const isDecimal = Boolean(product.na_vagu || product.jedinica_mere?.decimalna);
    const inStock = Boolean(product.usluga) || product.stock_quantity > 0;
    const imageSrc = product.image_url || "/images/placeholder-product.png";
    const [cartClicked, setCartClicked] = useState(false);
    const [quantity, setQuantity] = useState<number>(1);
    const cartBoxRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!cartClicked) return;

        const handleOutsideClick = (e: MouseEvent) => {
            if (cartBoxRef.current && !cartBoxRef.current.contains(e.target as Node)) {
                setCartClicked(false);
            }
        };

        document.addEventListener("mousedown", handleOutsideClick);
        return () => document.removeEventListener("mousedown", handleOutsideClick);
    }, [cartClicked]);

    const handleCardClick = () => {
        if (onSelect) {
            onSelect(product);
        } else {
            router.visit(`/proizvod/${product.id}`);
        }
    };

    const onLove = (product: Product): void => {
        router.post(
            "/lista-zelja/dodaj",
            {
                product: product.id,
            },
            { preserveScroll: true }
        );
    };

    const onBuy = (product: Product) => {
        setCartClicked(false);
        const validQuantity =
            quantity > 0 && (isDecimal || Number.isInteger(quantity)) ? quantity : 1;

        router.post(
            "/korpa/dodaj",
            {
                product: product.id,
                quantity: validQuantity,
            },
            {
                preserveScroll: true,
                onSuccess: () => setQuantity(1),
            }
        );
    };

    const onClickCart = () => {
        setCartClicked((prev) => !prev);
    };

    return (
        <div
            onClick={handleCardClick}
            className={`group flex h-full cursor-pointer flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-3.5 sm:p-4 shadow-sm transition-all duration-200 hover:border-blue-500/40 hover:shadow-md ${className}`}
        >
            <div>
                <div className="relative flex h-40 sm:h-44 w-full items-center justify-center overflow-hidden rounded-xl bg-slate-50 p-3">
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
                        {product.proizvodjac?.naziv || product.brand || "Aqua Trgosistem"}
                    </span>
                    <span
                        className={`shrink-0 rounded-full px-2 py-0.5 font-semibold ${inStock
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

            <div className="mt-4 flex flex-wrap items-end justify-between gap-2 border-t border-slate-100 pt-3">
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

                <div
                    ref={cartBoxRef}
                    onClick={(e) => e.stopPropagation()}
                    className="relative flex shrink-0 items-center gap-1.5"
                >
                    {cartClicked && (
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                onBuy(product);
                            }}
                            className="absolute bottom-full right-0 z-20 mb-2 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-lg"
                        >
                            <span className="text-xs font-semibold text-slate-600">
                                Količina:
                            </span>
                            <input
                                type="number"
                                min={isDecimal ? 0.1 : 1}
                                step={isDecimal ? "0.1" : "1"}
                                value={quantity}
                                onChange={(e) => setQuantity(Number(e.target.value))}
                                className="w-20 rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-center text-sm font-bold text-slate-800 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20"
                            />
                        </form>
                    )}
                    <IconButton
                        text=""
                        iconSrc="/images/icons/love.png"
                        className="shrink-0 gap-0 border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-slate-600 shadow-sm transition-all duration-200 hover:border-rose-200 hover:bg-rose-50 hover:shadow-md active:scale-95"
                        onClick={() => onLove(product)}
                    />
                    <IconButton
                        iconSrc="/images/icons/shopping-cart.png"
                        iconClassName="brightness-0 invert"
                        className="min-w-[84px] sm:w-[92px] shrink-0 justify-center border border-blue-600 bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:bg-blue-700 hover:shadow-md"
                        text={cartClicked ? "Kupi" : "Korpa"}
                        onClick={() => {
                            cartClicked ? onBuy(product) : onClickCart();
                        }}
                    />
                </div>
            </div>
        </div>
    );
}