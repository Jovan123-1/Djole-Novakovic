import React, { useState } from "react";
import { router } from "@inertiajs/react";
import IconButton from "@/Components/UI/IconButton";
import { IWishItem } from "@/types/models";

interface WishlistDataProps {
    wishList: IWishItem[];
}

export default function WishlistData({ wishList }: WishlistDataProps) {
    const [addedProductId, setAddedProductId] = useState<number | null>(null);
    const [busyProductId, setBusyProductId] = useState<number | null>(null);

    const handleAddToCart = (item: IWishItem) => {
        const product = item.product;
        setBusyProductId(product.id);

        router.post(
            "/korpa/dodaj",
            {
                product: product.id,
                quantity: 1,
            },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setAddedProductId(product.id);
                    setTimeout(() => {
                        setAddedProductId((current) => (current === product.id ? null : current));
                    }, 2500);
                },
                onFinish: () => setBusyProductId(null),
            }
        );
    };

    const handleRemove = (productId: number) => {
        setBusyProductId(productId);
        router.delete("/lista-zelja/brisanje", {
            data: { product: productId },
            preserveScroll: true,
            onFinish: () => setBusyProductId(null),
        });
    };

    return (
        <div className="w-full h-full flex flex-col min-h-0">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-gradient-to-r from-slate-50 via-blue-50/40 to-slate-50 p-4 sm:p-5 mb-5 shrink-0">
                <div>
                    <div className="flex flex-wrap items-center gap-2">
                        <h1 className="text-lg sm:text-xl font-bold text-slate-900">
                            Lista želja
                        </h1>
                        <span className="inline-flex items-center rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
                            {wishList.length} {wishList.length === 1 ? "artikal" : "artikala"}
                        </span>
                    </div>
                    <p className="text-sm text-slate-500 mt-0.5">
                        Sačuvani proizvodi koje možete brzo prebaciti u korpu ili pregledati detaljnije.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => router.visit("/")}
                    className="cursor-pointer rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 shrink-0"
                >
                    Istraži katalog
                </button>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto pr-1 space-y-3">
                {wishList.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/60 p-8 text-center">
                        <p className="text-sm font-medium text-slate-600 mb-4">
                            Vaša lista želja je trenutno prazna. Dodajte artikle koji vas zanimaju klikom na ikonicu srca.
                        </p>
                        <button
                            type="button"
                            onClick={() => router.visit("/")}
                            className="cursor-pointer rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
                        >
                            Pogledaj proizvode
                        </button>
                    </div>
                ) : (
                    wishList.map((item) => {
                        const product = item.product;
                        const inStock = Boolean(product.usluga) || product.stock_quantity > 0;
                        const unitLabel = product.jedinica_mere?.oznaka || product.unit || "kom";
                        const isBusy = busyProductId === product.id;

                        return (
                            <div
                                key={item.id}
                                className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-slate-50/50 p-3.5 sm:p-4 transition-all hover:border-blue-500/40 hover:bg-white hover:shadow-xs"
                            >
                                <div className="flex items-center gap-3.5 min-w-0">
                                    <button
                                        type="button"
                                        onClick={() => router.visit(`/proizvod/${product.id}`)}
                                        className="flex h-16 w-16 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-slate-200/70 bg-white p-1.5"
                                    >
                                        <img
                                            src={product.image_url || "/images/placeholder-product.png"}
                                            alt={product.name}
                                            className="max-h-full max-w-full object-contain transition-transform duration-200 group-hover:scale-105"
                                        />
                                    </button>

                                    <div className="min-w-0 space-y-1">
                                        <div className="flex flex-wrap items-center gap-2 text-xs">
                                            <span className="font-semibold uppercase tracking-wide text-blue-600">
                                                {product.proizvodjac?.naziv || product.brand || "Aqua Trgosistem"}
                                            </span>
                                            <span
                                                className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                                                    inStock
                                                        ? "bg-emerald-50 text-emerald-700"
                                                        : "bg-rose-50 text-rose-700"
                                                }`}
                                            >
                                                {inStock ? "Na stanju" : "Nema na stanju"}
                                            </span>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => router.visit(`/proizvod/${product.id}`)}
                                            className="cursor-pointer block text-left text-sm font-bold text-slate-900 hover:text-blue-600 transition-colors line-clamp-2"
                                        >
                                            {product.name}
                                        </button>

                                        <div className="flex flex-wrap items-baseline gap-2">
                                            <span className="text-sm font-extrabold text-blue-600">
                                                {Number(product.price).toLocaleString("sr-RS")} RSD
                                            </span>
                                            {unitLabel !== "kom" && (
                                                <span className="text-[11px] text-slate-400">/{unitLabel}</span>
                                            )}
                                            <span className="text-[11px] text-slate-400">• Šifra: {product.sku}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex shrink-0 items-center justify-end gap-2">
                                    <button
                                        type="button"
                                        disabled={!inStock || isBusy}
                                        onClick={() => handleAddToCart(item)}
                                        className="cursor-pointer rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        {addedProductId === product.id ? "Dodato ✓" : "U korpu"}
                                    </button>

                                    <IconButton
                                        text="Ukloni"
                                        iconSrc="/images/icons/trash.png"
                                        onClick={() => !isBusy && handleRemove(product.id)}
                                        className="shrink-0 gap-1 border border-slate-200 bg-white px-2.5 py-2 text-xs text-slate-600 shadow-2xs transition-all hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
                                    />
                                </div>
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
}
