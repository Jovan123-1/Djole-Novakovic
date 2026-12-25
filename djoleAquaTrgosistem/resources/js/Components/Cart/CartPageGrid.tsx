import React from "react";
import { ICartItem } from "./CartItem";
import { router } from "@inertiajs/react";
import CartGridItem from "./CartGridItem";
import CartForm from "./CartForm";
import { AdresaKorisnika, Korisnik } from "@/types/models";

interface CartPageGridProps {
    cartList: ICartItem[];
    auth: {
        user: Korisnik | null;
    }
    adrese: AdresaKorisnika[];
}

export default ({ cartList, auth, adrese }: CartPageGridProps) => {
    let cena = 0;
    cartList.forEach((x) => {
        cena += x.quantity * x.product.price;
    });
    console.log(auth);
    console.log(adrese);

    return (
        <div className="w-full px-3 sm:px-6 lg:px-12 xl:px-[100px] 2xl:px-[140px] py-6">
            {cartList.length === 0 && (
                <div className="w-full min-h-[calc(100vh-190px)] rounded-2xl border border-slate-200 bg-white px-6 py-12 flex flex-col items-center justify-center text-center shadow-sm">
                    <div className="mb-6 flex h-28 w-28 items-center justify-center rounded-full bg-slate-50 border border-slate-100 p-5">
                        <img
                            src="/images/icons/empty-cart.png"
                            alt="Prazna korpa"
                            className="h-full w-full object-contain opacity-80"
                        />
                    </div>

                    <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-2">
                        Vaša korpa je prazna
                    </h1>

                    <p className="max-w-md text-sm sm:text-base text-slate-500 mb-7">
                        Trenutno nemate nijedan proizvod u korpi. Pogledajte našu ponudu i dodajte željene artikle.
                    </p>

                    <button
                        type="button"
                        onClick={() => {
                            if (window.history.length > 1) {
                                window.history.back();
                            } else { router.visit('/') }
                        }}
                        className="cursor-pointer rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-blue-700"
                    >
                        Vrati se na kupovinu
                    </button>
                </div>
            )}

            {cartList.length > 0 && (
                <div className="w-full min-h-[calc(100vh-190px)] lg:h-[calc(100vh-190px)] rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm flex flex-col">
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3 shrink-0">
                        <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
                            Vaša korpa{" "}
                            <span className="text-base font-medium text-slate-500">
                                ({cartList.length} {cartList.length === 1 ? "stavka" : "stavki"})
                            </span>
                        </h1>
                        <button
                            type="button"
                            onClick={() => {
                                if (window.history.length > 1) {
                                    window.history.back();
                                } else { router.visit('/') }
                            }}
                            className="cursor-pointer text-sm font-semibold text-blue-600 hover:text-blue-700 transition"
                        >
                            ← Nastavi kupovinu
                        </button>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start lg:items-stretch flex-1 min-h-0">
                        <div className="lg:col-span-7 xl:col-span-7 max-h-[450px] lg:max-h-none lg:h-full overflow-y-auto rounded-2xl border border-slate-200 bg-slate-50/70 p-3 sm:p-4 flex flex-col gap-3.5 [scrollbar-width:thin] [scrollbar-color:#cbd5e1_transparent] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-slate-300 hover:[&::-webkit-scrollbar-thumb]:bg-slate-400">
                            {cartList.map((x) => (
                                <CartGridItem
                                    key={x.id ?? x.product.id}
                                    cartItem={x}
                                />
                            ))}
                        </div>

                        <div className="lg:col-span-5 xl:col-span-5 lg:h-full lg:overflow-y-auto">
                            <CartForm
                                user={auth.user}
                                adrese={adrese}
                                cartList={cartList}
                                ukupnaCena={cena}
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};