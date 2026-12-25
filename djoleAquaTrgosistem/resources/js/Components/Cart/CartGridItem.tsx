import React, { useEffect, useState } from "react";
import { ICartItem } from "./CartItem";
import { router } from "@inertiajs/react";
import IconButton from "@/Components/UI/IconButton";

interface CartGridRowProps {
    cartItem: ICartItem;
}

export default ({ cartItem }: CartGridRowProps) => {
    const [newQuantity, setNewQuantity] = useState<number>(cartItem.quantity);

    useEffect(() => {
        setNewQuantity(cartItem.quantity);
    }, [cartItem.quantity]);

    const product = cartItem.product;
    const imageSrc = product.image_url || "/images/placeholder-product.png";
    const isDecimal = Boolean(product.na_vagu || product.jedinica_mere?.decimalna);
    const unitPrice = Number(product.price);
    const totalItemPrice = Math.round(unitPrice * Number(newQuantity) * 100) / 100;

    const deleteItem = () => {
        router.delete("/korpa/brisanje", {
            data: { product: product.id },
            preserveScroll: true,
        });
    };

    const updateItem = (quantity: number) => {
        if (quantity <= 0 || (!isDecimal && !Number.isInteger(quantity))) return;

        router.put(
            "/korpa/update",
            {
                product: product.id,
                quantity,
            },
            {
                preserveScroll: true,
            }
        );
    };

    const handleStep = (delta: number) => {
        const next = Math.round((Number(newQuantity) + delta) * 100) / 100;
        const minVal = isDecimal ? 0.1 : 1;
        if (next < minVal) return;
        if (!product.usluga && product.stock_quantity && next > product.stock_quantity) return;
        setNewQuantity(next);
        updateItem(next);
    };

    return (
        <div className="group flex flex-col sm:flex-row sm:items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition-all duration-200 hover:border-blue-500/40 hover:shadow-md">
            <div className="flex items-center gap-4 flex-1 min-w-0">
                <div className="flex h-20 w-20 sm:h-24 sm:w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-slate-50 p-2 border border-slate-100">
                    <img
                        src={imageSrc}
                        alt={product.name}
                        className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                </div>

                <div className="flex flex-col gap-1 min-w-0">
                    <h3 className="line-clamp-2 text-sm sm:text-base font-bold leading-snug text-slate-900 transition-colors group-hover:text-blue-600">
                        {product.name}
                    </h3>
                    {product.sku && (
                        <p className="text-xs text-slate-400">
                            Šifra: <span className="font-medium text-slate-600">{product.sku}</span>
                        </p>
                    )}
                    <p className="text-xs sm:text-sm text-slate-500">
                        Cena po jedinici:{" "}
                        <span className="font-semibold text-slate-700">
                            {unitPrice.toLocaleString("sr-RS")} RSD
                        </span>
                        {product.jedinica_mere?.naziv ? ` / ${product.jedinica_mere.naziv}` : ""}
                    </p>
                </div>
            </div>

            <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between gap-3 sm:gap-2.5 border-t sm:border-t-0 border-slate-100 pt-3 sm:pt-0 shrink-0">
                <div className="text-left sm:text-right">
                    <p className="text-[11px] font-medium text-slate-400 uppercase tracking-wide">
                        Ukupno
                    </p>
                    <p className="text-base sm:text-lg font-extrabold text-blue-600">
                        {totalItemPrice.toLocaleString("sr-RS")} RSD
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    <div className="flex items-center rounded-lg border border-slate-300 bg-slate-50 overflow-hidden">
                        <button
                            type="button"
                            onClick={() => handleStep(isDecimal ? -0.1 : -1)}
                            className="cursor-pointer px-2.5 py-1.5 text-sm font-bold text-slate-600 hover:bg-slate-200 transition"
                        >
                            −
                        </button>
                        <input
                            type="number"
                            min={isDecimal ? 0.1 : 1}
                            step={isDecimal ? "0.1" : "1"}
                            max={product.usluga ? undefined : product.stock_quantity}
                            value={newQuantity}
                            onChange={(e) => {
                                const val = Number(e.target.value);
                                setNewQuantity(val);
                                updateItem(val);
                            }}
                            className="w-14 bg-white py-1.5 text-center text-xs sm:text-sm font-bold text-slate-800 outline-none"
                        />
                        <button
                            type="button"
                            onClick={() => handleStep(isDecimal ? 0.1 : 1)}
                            className="cursor-pointer px-2.5 py-1.5 text-sm font-bold text-slate-600 hover:bg-slate-200 transition"
                        >
                            +
                        </button>
                    </div>

                    <IconButton
                        text="Ukloni"
                        onClick={deleteItem}
                        iconSrc="/images/icons/trash.png"
                        className="shrink-0 gap-1 border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-600 shadow-xs transition-all duration-200 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 active:scale-95"
                    />
                </div>
            </div>
        </div>
    );
}