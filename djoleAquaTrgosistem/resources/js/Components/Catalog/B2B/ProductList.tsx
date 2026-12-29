import React, { useState } from "react";
import { Proizvod } from "@/types/models";
import { router } from "@inertiajs/react";

type CartItemSummary = {
    product_id: number;
    quantity: number | string;
};

type ProductListProps = {
    products: Proizvod[];
    cartItems?: CartItemSummary[];
};

export default ({ products = [], cartItems = [] }: ProductListProps) => {
    const [quantities, setQuantities] = useState<Record<number, string>>({});
    const [rowErrors, setRowErrors] = useState<Record<number, string>>({});
    const [loadingId, setLoadingId] = useState<number | null>(null);

    const isDecimalProduct = (p: Proizvod) => {
        const item = p as any;
        return Boolean(
            item.na_vagu ||
            item.jedinica_mere?.decimalna ||
            item.jedinicaMere?.decimalna
        );
    };

    const isServiceProduct = (p: Proizvod) => Boolean((p as any).usluga);

    const getAvailableStock = (p: Proizvod) => {
        const item = p as any;
        if (Array.isArray(item.zalihe) && item.zalihe.length > 0) {
            return item.zalihe.reduce(
                (sum: number, z: any) =>
                    sum + Math.max(0, Number(z.kolicina) - Number(z.rezervisano)),
                0
            );
        }
        return Number(p.stock_quantity ?? 0);
    };

    const getUnitLabel = (p: Proizvod) => {
        const item = p as any;
        return (
            item.jedinica_mere?.oznaka ||
            item.jedinica_mere?.skracenica ||
            item.jedinicaMere?.oznaka ||
            ""
        );
    };

    const getCartQuantity = (productId: number) => {
        const found = cartItems.find(
            (item) => Number(item.product_id) === Number(productId)
        );
        return found ? Number(found.quantity) : 0;
    };

    const getRawQuantity = (productId: number) => {
        if (quantities[productId] !== undefined) return quantities[productId];
        return "1";
    };

    const parseQuantity = (raw: string, decimal: boolean) => {
        const normalized = raw.replace(",", ".").trim();
        const num = Number(normalized);
        if (!Number.isFinite(num) || num <= 0) return null;
        return decimal ? Math.round(num * 1000) / 1000 : Math.floor(num);
    };

    const clearRowError = (productId: number) => {
        setRowErrors((prev) => {
            if (!prev[productId]) return prev;
            const next = { ...prev };
            delete next[productId];
            return next;
        });
    };

    const setQuantityValue = (p: Proizvod, value: string) => {
        const decimal = isDecimalProduct(p);
        const pattern = decimal ? /^\d*([.,]\d{0,3})?$/ : /^\d*$/;
        if (!pattern.test(value)) return;
        clearRowError(p.id);
        setQuantities((prev) => ({ ...prev, [p.id]: value }));
    };

    const stepQuantity = (p: Proizvod, direction: 1 | -1) => {
        const decimal = isDecimalProduct(p);
        const service = isServiceProduct(p);
        const stock = getAvailableStock(p);
        const step = decimal ? 0.1 : 1;
        const min = decimal ? 0.1 : 1;
        const current = parseQuantity(getRawQuantity(p.id), decimal) ?? min;
        let next = Math.round((current + direction * step) * 1000) / 1000;

        if (next < min) next = min;
        if (!service && stock > 0 && next > stock) next = stock;

        clearRowError(p.id);
        setQuantities((prev) => ({ ...prev, [p.id]: String(next) }));
    };

    const handleBlur = (p: Proizvod) => {
        const decimal = isDecimalProduct(p);
        const service = isServiceProduct(p);
        const stock = getAvailableStock(p);
        const min = decimal ? 0.1 : 1;
        const parsed = parseQuantity(getRawQuantity(p.id), decimal);

        if (parsed === null) {
            const fallback = !service && stock > 0 && stock < min ? stock : min;
            setQuantities((prev) => ({ ...prev, [p.id]: String(fallback) }));
            return;
        }

        if (!service && stock > 0 && parsed > stock) {
            setQuantities((prev) => ({ ...prev, [p.id]: String(stock) }));
            return;
        }

        setQuantities((prev) => ({ ...prev, [p.id]: String(parsed) }));
    };

    const validateBeforeSend = (p: Proizvod) => {
        const decimal = isDecimalProduct(p);
        const raw = getRawQuantity(p.id);
        const qty = parseQuantity(raw, decimal);
        if (qty === null) {
            setRowErrors((prev) => ({
                ...prev,
                [p.id]: "Unesite ispravnu količinu.",
            }));
            return null;
        }
        return qty;
    };

    const extractFirstError = (errors: Record<string, string>) => {
        return errors.quantity || errors.product || Object.values(errors)[0] || "Greška pri slanju zahteva.";
    };

    const handleAddToCart = (p: Proizvod) => {
        const qty = validateBeforeSend(p);
        if (qty === null) return;

        clearRowError(p.id);
        setLoadingId(p.id);

        router.post(
            "/korpa/dodaj",
            {
                product: p.id,
                quantity: qty,
            },
            {
                preserveScroll: true,
                onError: (errors) => {
                    setRowErrors((prev) => ({
                        ...prev,
                        [p.id]: extractFirstError(errors),
                    }));
                },
                onFinish: () => setLoadingId(null),
            }
        );
    };

    const handleUpdateCart = (p: Proizvod) => {
        const qty = validateBeforeSend(p);
        if (qty === null) return;

        clearRowError(p.id);
        setLoadingId(p.id);

        router.put(
            "/korpa/update",
            {
                product: p.id,
                quantity: qty,
            },
            {
                preserveScroll: true,
                onError: (errors) => {
                    setRowErrors((prev) => ({
                        ...prev,
                        [p.id]: extractFirstError(errors),
                    }));
                },
                onFinish: () => setLoadingId(null),
            }
        );
    };

    const handleDeleteCartItem = (p: Proizvod) => {
        clearRowError(p.id);
        setLoadingId(p.id);

        router.delete("/korpa/brisanje", {
            data: {
                product: p.id,
            },
            preserveScroll: true,
            onError: (errors) => {
                setRowErrors((prev) => ({
                    ...prev,
                    [p.id]: extractFirstError(errors),
                }));
            },
            onFinish: () => setLoadingId(null),
        });
    };

    return (
        <div className="w-full">
            <div className="w-full bg-white border border-slate-200 rounded-2xl overflow-hidden divide-y divide-slate-200 shadow-sm">
                {products.length === 0 ? (
                    <div className="px-5 py-10 text-center text-sm text-slate-500">
                        Nema proizvoda za prikaz.
                    </div>
                ) : (
                    products.map((p: Proizvod) => {
                        if (!p.is_active) return null;

                        const decimal = isDecimalProduct(p);
                        const service = isServiceProduct(p);
                        const stock = getAvailableStock(p);
                        const unit = getUnitLabel(p);
                        const outOfStock = !service && stock <= 0;
                        const isLoading = loadingId === p.id;
                        const inCartQty = getCartQuantity(p.id);
                        const rowError = rowErrors[p.id];

                        return (
                            <div
                                key={p.id}
                                className="w-full flex flex-col lg:flex-row lg:items-center justify-between gap-4 px-5 py-4 hover:bg-slate-50 transition-colors"
                            >
                                <div className="flex items-center gap-4 min-w-0 flex-1">
                                    <div className="w-16 h-16 shrink-0 flex items-center justify-center rounded-lg bg-slate-50 border border-slate-200 overflow-hidden p-1.5">
                                        {(p as any).image_url ? (
                                            <img
                                                src={(p as any).image_url}
                                                alt={p.name}
                                                onError={(e) => {
                                                    e.currentTarget.style.display = "none";
                                                }}
                                                className="w-full h-full object-contain"
                                            />
                                        ) : (
                                            <span className="text-[10px] font-medium text-slate-400 text-center leading-tight">
                                                Nema slike
                                            </span>
                                        )}
                                    </div>
                                    <div className="min-w-0">
                                        <h2 className="text-base font-semibold text-slate-900 truncate">
                                            {p.name}
                                        </h2>
                                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-xs text-slate-500">
                                            {p.sku && (
                                                <span>
                                                    Šifra:{" "}
                                                    <span className="font-medium text-slate-700">
                                                        {p.sku}
                                                    </span>
                                                </span>
                                            )}
                                            <span
                                                className={
                                                    service || stock > 0
                                                        ? "text-emerald-600 font-medium"
                                                        : "text-red-500 font-medium"
                                                }
                                            >
                                                {service
                                                    ? "Usluga"
                                                    : stock > 0
                                                        ? `Na stanju: ${stock}${unit ? ` ${unit}` : ""}`
                                                        : "Nema na stanju"}
                                            </span>
                                        </div>
                                        {p.description && (
                                            <p className="text-xs text-slate-500 mt-1 line-clamp-1">
                                                {p.description}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div className="flex flex-col lg:items-end gap-2 shrink-0">
                                    <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3">
                                        <div className="text-lg font-bold text-slate-900 whitespace-nowrap mr-1">
                                            {Number(p.price).toLocaleString("sr-RS")} RSD
                                        </div>

                                        <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-white">
                                            <button
                                                type="button"
                                                disabled={outOfStock || isLoading}
                                                onClick={() => stepQuantity(p, -1)}
                                                className="w-8 h-9 flex items-center justify-center text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer font-semibold"
                                            >
                                                −
                                            </button>
                                            <input
                                                type="text"
                                                inputMode={decimal ? "decimal" : "numeric"}
                                                disabled={outOfStock || isLoading}
                                                value={getRawQuantity(p.id)}
                                                onChange={(e) => setQuantityValue(p, e.target.value)}
                                                onBlur={() => handleBlur(p)}
                                                className="w-14 h-9 text-center text-sm font-medium text-slate-900 border-x border-slate-200 focus:outline-none disabled:bg-slate-50 disabled:text-slate-400"
                                            />
                                            <button
                                                type="button"
                                                disabled={outOfStock || isLoading}
                                                onClick={() => stepQuantity(p, 1)}
                                                className="w-8 h-9 flex items-center justify-center text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer font-semibold"
                                            >
                                                +
                                            </button>
                                        </div>

                                        <button
                                            type="button"
                                            disabled={outOfStock || isLoading}
                                            onClick={() => handleAddToCart(p)}
                                            className="inline-flex items-center justify-center px-4 h-9 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
                                        >
                                            {isLoading ? "Slanje..." : "U korpu"}
                                        </button>
                                    </div>

                                    {inCartQty > 0 && (
                                        <div className="flex items-center gap-3 text-xs">
                                            <span className="text-slate-500">
                                                U korpi:{" "}
                                                <span className="font-semibold text-slate-800">
                                                    {inCartQty}
                                                    {unit ? ` ${unit}` : ""}
                                                </span>
                                            </span>
                                            <button
                                                type="button"
                                                disabled={outOfStock || isLoading}
                                                onClick={() => handleUpdateCart(p)}
                                                className="font-semibold text-blue-600 hover:text-blue-700 disabled:text-slate-300 cursor-pointer"
                                            >
                                                Ažuriraj
                                            </button>
                                            <button
                                                type="button"
                                                disabled={isLoading}
                                                onClick={() => handleDeleteCartItem(p)}
                                                className="font-semibold text-red-600 hover:text-red-700 disabled:text-slate-300 cursor-pointer"
                                            >
                                                Ukloni
                                            </button>
                                        </div>
                                    )}

                                    {rowError && (
                                        <p className="text-xs font-medium text-red-600">
                                            {rowError}
                                        </p>
                                    )}
                                </div>
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
};