import React, { useState, useEffect } from "react";
import { ICartItem } from "@/types/models";
import IconButton from "@/Components/UI/IconButton";
import { router } from "@inertiajs/react";

export type { ICartItem } from "@/types/models";

interface CartItemProps {
    cartItem: ICartItem;
}

export default ({ cartItem }: CartItemProps) => {
    const [newQuantity, setNewQuantity] = useState<number>(cartItem.quantity);

    useEffect(() => {
        setNewQuantity(cartItem.quantity);
    }, [cartItem.quantity]);

    const deleteItem = () => {
        router.delete("/korpa/brisanje", {
            data: { product: cartItem.product.id },
            preserveScroll: true,
        });
    };

    const imageSrc = cartItem.product.image_url || "/images/placeholder-product.png";
    const product = cartItem.product;
    const isDecimal = Boolean(product.na_vagu || product.jedinica_mere?.decimalna);
    const ukupnaCena = () => Math.round(Number(product.price) * Number(cartItem.quantity) * 100) / 100;

    const updateItem = (quantity: number) => {
        if (quantity <= 0 || (!isDecimal && !Number.isInteger(quantity))) return;

        router.put(
            "/korpa/update",
            {
                product: cartItem.product.id,
                quantity,
            },
            {
                preserveScroll: true,
            }
        );
    };
    return (
        <div className="group flex items-center gap-2.5 sm:gap-3 rounded-2xl border border-slate-200/80 bg-white p-2.5 sm:p-3 shadow-sm transition-all duration-200 hover:border-blue-500/40 hover:shadow-md">
            <div className="flex h-12 w-12 sm:h-16 sm:w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-slate-50 p-1.5">
                <img
                    src={imageSrc}
                    alt={product.name}
                    className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
            </div>

            <div className="flex min-w-0 flex-1 flex-col gap-1">
                <h4 className="line-clamp-2 text-xs sm:text-sm font-bold leading-snug text-slate-900 transition-colors group-hover:text-blue-600">
                    {product.name}
                </h4>
                <h4 className="text-xs sm:text-sm font-extrabold text-blue-600">
                    {ukupnaCena().toLocaleString("sr-RS")} RSD
                </h4>
            </div>

            <div className="flex shrink-0 flex-col items-end gap-1.5 sm:gap-2">
                <form
                    onSubmit={(e) => e.preventDefault()}
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-1 sm:gap-1.5"
                >
                    <span className="text-[11px] font-semibold text-slate-500">
                        Kol:
                    </span>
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
                            ukupnaCena()
                        }}
                        className="w-12 sm:w-14 rounded-lg border border-slate-300 bg-slate-50 px-1 sm:px-1.5 py-1 text-center text-xs font-bold text-slate-800 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20"
                    />
                </form>

                <IconButton
                    text="Ukloni"
                    onClick={deleteItem}
                    iconSrc="/images/icons/trash.png"
                    className="shrink-0 gap-1 border border-slate-200 bg-slate-50 px-2 py-1 text-xs text-slate-600 shadow-xs transition-all duration-200 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 active:scale-95"
                />
            </div>
        </div>
    );
};