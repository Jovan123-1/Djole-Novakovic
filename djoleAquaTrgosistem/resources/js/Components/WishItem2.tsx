import React from "react";
import IconButton from "./iconButtons";
import { Product } from "@/Pages/Products";
import { router } from "@inertiajs/react";

export interface IWishItem {
    id: number;
    user_id?: number;
    gost_id?: number;
    product: Product;
}

interface WishItemProps {
    wishItem: IWishItem;
}

export default ({ wishItem }: WishItemProps) => {
    const product = wishItem.product;

    const deleteItem = () => {
        router.delete("/lista-zelja/brisanje", {
            data: { product: product.id },
            preserveScroll: true,
        });
    };

    const imageSrc = product.image_url || "/images/placeholder-product.png";

    return (
        <div className="group flex items-center gap-2.5 sm:gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-2.5 sm:p-3 shadow-sm transition-all duration-200 hover:border-blue-500/40 hover:shadow-md">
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
                    {Number(product.price).toLocaleString("sr-RS")} RSD
                </h4>
            </div>
            <div className="shrink-0">
                <IconButton
                    text="Ukloni"
                    onClick={deleteItem}
                    iconSrc="/images/icons/trash.png"
                    className="shrink-0 gap-1 border border-slate-200 bg-slate-50 px-2 sm:px-2.5 py-1.5 text-slate-600 shadow-xs transition-all duration-200 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 active:scale-95"
                />
            </div>
        </div>
    );
};