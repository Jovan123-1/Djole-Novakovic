import React from "react";
import CartItem from "./CartItem";
import IconButton from "@/Components/UI/IconButton";
import { ICartItem } from "@/types/models";
import { router } from "@inertiajs/react";

interface CartDivProps {
    CartProducts: ICartItem[];

}

export default ({ CartProducts }: CartDivProps) => {
    const CartOpen = () => {
        router.visit('/korpa')
    }
    const zbir = () => {
        let zbirCena = 0;
        CartProducts.forEach((x: ICartItem) => {
            const cenaElementa = Number(x.quantity) * Number(x.product.price);
            zbirCena += cenaElementa;
        });
        return Math.round(zbirCena * 100) / 100;
    };

    return (
        <div className="flex w-full sm:w-96 flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-xl ring-1 ring-slate-900/5">
            <div className="flex max-h-[55vh] sm:h-72 flex-col gap-2.5 overflow-y-auto pr-1.5 [scrollbar-color:#cbd5e1_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-track]:bg-slate-100/80 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-slate-300 hover:[&::-webkit-scrollbar-thumb]:bg-blue-500">
                {CartProducts.length === 0 ? (
                    <div className="flex h-full items-center justify-center py-8 sm:py-0">
                        <p className="text-center text-xs font-medium text-slate-400">
                            Korpa je trenutno prazna
                        </p>
                    </div>
                ) : (
                    CartProducts.map((cart: ICartItem) => (
                        <CartItem key={cart.id} cartItem={cart} />
                    ))
                )}
            </div>

            {CartProducts.length > 0 && (
                <div className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/90 px-3.5 py-2.5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Ukupno za uplatu
                    </span>
                    <span className="text-base font-extrabold text-blue-600">
                        {zbir().toLocaleString("sr-RS")} RSD
                    </span>
                </div>
            )}

            {
                CartProducts.length > 0 && <div className="flex items-center gap-2 border-t border-slate-100 pt-2.5">
                    <IconButton
                        onClick={CartOpen}
                        text="Kupi"
                        className="flex-1 justify-center border border-blue-600 bg-blue-600 px-3 py-2 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:bg-blue-700 hover:shadow-md active:scale-95"
                    />
                </div>
            }
        </div>
    );
};
