import React, { useState } from "react";
import { Head, router } from "@inertiajs/react";
import Header from "@/Layouts/Header";
import Footer from "@/Layouts/Footer";

interface JedinicaMere {
    id: number;
    naziv: string;
    oznaka?: string;
    decimalna?: boolean | number;
}

interface Proizvodjac {
    id: number;
    naziv: string;
}

interface PoreskaStopa {
    id: number;
    stopa?: number;
    naziv?: string;
}

interface Zaliha {
    kolicina: number;
    rezervisano: number;
}

interface Barkod {
    barkod: string;
}

interface Proizvod {
    id: number;
    name: string;
    sku?: string;
    description?: string;
    price: number;
    stock_quantity?: number;
    image_url?: string;
    na_vagu?: boolean | number;
    usluga?: boolean | number;
    jedinica_mere?: JedinicaMere | null;
    proizvodjac?: Proizvodjac | null;
    poreska_stopa?: PoreskaStopa | null;
    glavni_barkod?: Barkod | null;
    zalihe?: Zaliha[];
}

interface ProductShowProps {
    product: Proizvod;
    relatedProducts?: Proizvod[];
}

export default ({ product, relatedProducts = [] }: ProductShowProps) => {
    const dozvoljenaDecimala = Boolean(
        product.na_vagu || product.jedinica_mere?.decimalna
    );
    const jedinica =
        product.jedinica_mere?.oznaka || product.jedinica_mere?.naziv || "kom";

    const dostupnaZaliha =
        product.zalihe && product.zalihe.length > 0
            ? product.zalihe.reduce(
                (acc, z) =>
                    acc + Math.max(0, Number(z.kolicina) - Number(z.rezervisano)),
                0
            )
            : Number(product.stock_quantity ?? 0);

    const naStanju = Boolean(product.usluga) || dostupnaZaliha > 0;

    const [quantity, setQuantity] = useState<number>(1);
    const [loadingCart, setLoadingCart] = useState(false);
    const [loadingWish, setLoadingWish] = useState(false);
    const [activeTab, setActiveTab] = useState<"opis" | "specifikacije">(
        product.description ? "opis" : "specifikacije"
    );

    const ukupnaCena = Number(product.price) * quantity;

    const handleQuantityChange = (val: string) => {
        const parsed = dozvoljenaDecimala ? parseFloat(val) : parseInt(val, 10);
        if (isNaN(parsed) || parsed <= 0) {
            setQuantity(dozvoljenaDecimala ? 0.1 : 1);
            return;
        }
        if (!product.usluga && parsed > dostupnaZaliha) {
            setQuantity(dostupnaZaliha);
            return;
        }
        setQuantity(parsed);
    };

    const decreaseQty = () => {
        const step = dozvoljenaDecimala ? 0.5 : 1;
        setQuantity((prev) => {
            const next = Number((prev - step).toFixed(3));
            return next > 0 ? next : prev;
        });
    };

    const increaseQty = () => {
        const step = dozvoljenaDecimala ? 0.5 : 1;
        setQuantity((prev) => {
            const next = Number((prev + step).toFixed(3));
            if (!product.usluga && next > dostupnaZaliha) return prev;
            return next;
        });
    };

    const handleAddToCart = () => {
        if (!naStanju) return;
        setLoadingCart(true);
        router.post(
            "/korpa/dodaj",
            {
                product: product.id,
                quantity,
            },
            {
                preserveScroll: true,
                onFinish: () => setLoadingCart(false),
            }
        );
    };

    const handleAddToWishlist = () => {
        setLoadingWish(true);
        router.post(
            "/lista-zelja/dodaj",
            {
                product: product.id,
            },
            {
                preserveScroll: true,
                onFinish: () => setLoadingWish(false),
            }
        );
    };

    const specifikacije = [
        product.proizvodjac?.naziv && {
            label: "Proizvođač",
            value: product.proizvodjac.naziv,
        },
        product.sku && { label: "Šifra artikla", value: product.sku },
        product.glavni_barkod?.barkod && {
            label: "Barkod (EAN)",
            value: product.glavni_barkod.barkod,
        },
        { label: "Jedinica mere", value: jedinica },
        product.poreska_stopa?.stopa !== undefined && {
            label: "Poreska stopa (PDV)",
            value: `${product.poreska_stopa.stopa}%`,
        },
        {
            label: "Tip artikla",
            value: product.usluga
                ? "Usluga"
                : dozvoljenaDecimala
                    ? "Merenje na vagu / decimalno"
                    : "Komadni artikal",
        },
    ].filter(Boolean) as { label: string; value: string }[];

    return (
        <div className="min-h-screen bg-slate-50/70 flex flex-col">
            <Head title={product.name} />
            <Header />

            <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:py-10">
                {/* Gornja navigacija */}
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                    <button
                        type="button"
                        onClick={() => window.history.back()}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-600 shadow-sm transition hover:border-blue-500/40 hover:text-blue-600"
                    >
                        <span>←</span>
                        <span>Nazad na proizvode</span>
                    </button>

                    {product.sku && (
                        <span className="rounded-lg bg-slate-200/60 px-2.5 py-1 text-xs font-medium text-slate-600">
                            Šifra: <span className="font-bold text-slate-800">{product.sku}</span>
                        </span>
                    )}
                </div>

                {/* Glavni blok */}
                <div className="grid grid-cols-1 gap-8 rounded-3xl border border-slate-200/80 bg-white p-5 sm:p-8 shadow-sm lg:grid-cols-12">
                    {/* Leva kolona: Slika */}
                    <div className="lg:col-span-6">
                        <div className="group relative flex aspect-square items-center justify-center overflow-hidden rounded-2xl border border-slate-100 bg-gradient-to-br from-slate-50 to-slate-100/70 p-8">
                            {product.image_url ? (
                                <img
                                    src={product.image_url}
                                    alt={product.name}
                                    className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
                                />
                            ) : (
                                <div className="flex flex-col items-center gap-2 text-slate-400">
                                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-200/60 text-2xl">
                                        📦
                                    </div>
                                    <span className="text-sm font-medium">
                                        Slika nije dostupna
                                    </span>
                                </div>
                            )}

                            {/* Bedž stanja preko slike */}
                            <div className="absolute left-4 top-4">
                                <span
                                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold shadow-sm backdrop-blur-sm ${product.usluga
                                        ? "bg-blue-600/90 text-white"
                                        : naStanju
                                            ? "bg-emerald-500/90 text-white"
                                            : "bg-rose-500/90 text-white"
                                        }`}
                                >
                                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                                    {product.usluga
                                        ? "Usluga"
                                        : naStanju
                                            ? "Na stanju"
                                            : "Nema na stanju"}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Desna kolona: Detalji i kupovina */}
                    <div className="flex flex-col justify-between lg:col-span-6">
                        <div className="space-y-5">
                            {/* Proizvođač */}
                            {product.proizvodjac?.naziv && (
                                <span className="inline-block rounded-lg bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
                                    {product.proizvodjac.naziv}
                                </span>
                            )}

                            {/* Naziv */}
                            <h1 className="text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-3xl">
                                {product.name}
                            </h1>

                            {/* Kratak status zaliha */}
                            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-500">
                                {!product.usluga && (
                                    <span>
                                        Dostupno:{" "}
                                        <strong
                                            className={
                                                naStanju
                                                    ? "text-emerald-600"
                                                    : "text-rose-600"
                                            }
                                        >
                                            {naStanju
                                                ? `${dostupnaZaliha} ${jedinica}`
                                                : "0 " + jedinica}
                                        </strong>
                                    </span>
                                )}
                                {product.glavni_barkod?.barkod && (
                                    <span>
                                        EAN:{" "}
                                        <strong className="text-slate-700">
                                            {product.glavni_barkod.barkod}
                                        </strong>
                                    </span>
                                )}
                            </div>

                            {/* Cena kartica */}
                            <div className="rounded-2xl border border-blue-100 bg-blue-50/50 p-5">
                                <div className="flex flex-wrap items-end justify-between gap-3">
                                    <div>
                                        <span className="block text-xs font-semibold uppercase tracking-wide text-blue-600/80">
                                            Cena
                                        </span>
                                        <div className="mt-0.5 flex items-baseline gap-1.5">
                                            <span className="text-3xl font-extrabold text-blue-600 sm:text-4xl">
                                                {Number(product.price).toLocaleString(
                                                    "sr-RS"
                                                )}{" "}
                                                <span className="text-xl font-bold">
                                                    RSD
                                                </span>
                                            </span>
                                            <span className="text-sm font-medium text-slate-500">
                                                / {jedinica}
                                            </span>
                                        </div>
                                    </div>

                                    {product.poreska_stopa?.stopa !== undefined && (
                                        <span className="rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-slate-600 shadow-sm">
                                            PDV {product.poreska_stopa.stopa}% uključen
                                        </span>
                                    )}
                                </div>
                            </div>

                            {/* Količina i dugmad */}
                            <div className="space-y-3 pt-1">
                                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                                    <div className="flex items-center justify-between overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm sm:justify-start">
                                        <button
                                            type="button"
                                            onClick={decreaseQty}
                                            className="cursor-pointer px-4 py-3 text-lg font-bold text-slate-600 transition hover:bg-slate-50 hover:text-blue-600"
                                        >
                                            −
                                        </button>
                                        <input
                                            type="number"
                                            step={dozvoljenaDecimala ? "0.1" : "1"}
                                            min={dozvoljenaDecimala ? "0.1" : "1"}
                                            value={quantity}
                                            onChange={(e) =>
                                                handleQuantityChange(e.target.value)
                                            }
                                            className="w-20 border-x border-slate-200 py-3 text-center text-sm font-bold text-slate-900 focus:outline-none"
                                        />
                                        <button
                                            type="button"
                                            onClick={increaseQty}
                                            className="cursor-pointer px-4 py-3 text-lg font-bold text-slate-600 transition hover:bg-slate-50 hover:text-blue-600"
                                        >
                                            +
                                        </button>
                                    </div>

                                    <button
                                        type="button"
                                        disabled={!naStanju || loadingCart}
                                        onClick={handleAddToCart}
                                        className="flex-1 cursor-pointer rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700 hover:shadow-md active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        {loadingCart
                                            ? "Dodavanje..."
                                            : `Dodaj u korpu · ${ukupnaCena.toLocaleString(
                                                "sr-RS"
                                            )} RSD`}
                                    </button>
                                </div>

                                <button
                                    type="button"
                                    disabled={loadingWish}
                                    onClick={handleAddToWishlist}
                                    className="w-full cursor-pointer rounded-xl border border-slate-200 bg-white py-3 text-sm font-semibold text-slate-700 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 disabled:opacity-50"
                                >
                                    {loadingWish
                                        ? "Čuvanje..."
                                        : "♡ Sačuvaj u listu želja"}
                                </button>
                            </div>
                        </div>

                        {/* Kratke prednosti */}
                        <div className="mt-6 grid grid-cols-3 gap-2 border-t border-slate-100 pt-5 text-center">
                            <div className="rounded-xl bg-slate-50 p-2.5">
                                <span className="block text-sm">🚚</span>
                                <span className="mt-0.5 block text-[11px] font-semibold text-slate-600">
                                    Brza dostava
                                </span>
                            </div>
                            <div className="rounded-xl bg-slate-50 p-2.5">
                                <span className="block text-sm">🛡️</span>
                                <span className="mt-0.5 block text-[11px] font-semibold text-slate-600">
                                    Sigurna kupovina
                                </span>
                            </div>
                            <div className="rounded-xl bg-slate-50 p-2.5">
                                <span className="block text-sm">💳</span>
                                <span className="mt-0.5 block text-[11px] font-semibold text-slate-600">
                                    Pouzeće / kartica
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tabovi: Opis / Specifikacije */}
                <div className="mt-8 rounded-3xl border border-slate-200/80 bg-white p-5 sm:p-8 shadow-sm">
                    <div className="mb-6 flex gap-2 border-b border-slate-100 pb-3">
                        {product.description && (
                            <button
                                type="button"
                                onClick={() => setActiveTab("opis")}
                                className={`cursor-pointer rounded-xl px-4 py-2 text-sm font-bold transition ${activeTab === "opis"
                                    ? "bg-blue-600 text-white shadow-sm"
                                    : "text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                                    }`}
                            >
                                Opis proizvoda
                            </button>
                        )}
                        <button
                            type="button"
                            onClick={() => setActiveTab("specifikacije")}
                            className={`cursor-pointer rounded-xl px-4 py-2 text-sm font-bold transition ${activeTab === "specifikacije"
                                ? "bg-blue-600 text-white shadow-sm"
                                : "text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                                }`}
                        >
                            Specifikacije
                        </button>
                    </div>

                    {activeTab === "opis" && product.description && (
                        <div className="prose max-w-none">
                            <p className="whitespace-pre-line text-sm sm:text-base leading-relaxed text-slate-600">
                                {product.description}
                            </p>
                        </div>
                    )}

                    {activeTab === "specifikacije" && (
                        <div className="divide-y divide-slate-100 rounded-2xl border border-slate-100 overflow-hidden">
                            {specifikacije.map((spec, i) => (
                                <div
                                    key={spec.label}
                                    className={`grid grid-cols-2 gap-4 px-4 py-3 text-sm ${i % 2 === 0 ? "bg-slate-50/60" : "bg-white"
                                        }`}
                                >
                                    <span className="font-medium text-slate-500">
                                        {spec.label}
                                    </span>
                                    <span className="font-semibold text-slate-900">
                                        {spec.value}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Slični proizvodi */}
                {relatedProducts.length > 0 && (
                    <section className="mt-12">
                        <div className="mb-5 flex items-center justify-between">
                            <h2 className="text-xl font-extrabold text-slate-900">
                                Slični proizvodi
                            </h2>
                            <span className="text-xs font-medium text-slate-400">
                                {relatedProducts.length} predloga
                            </span>
                        </div>
                        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                            {relatedProducts.map((item) => (
                                <div
                                    key={item.id}
                                    onClick={() => router.visit(`/proizvod/${item.id}`)}
                                    className="group cursor-pointer rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/40 hover:shadow-md"
                                >
                                    <div className="mb-3 flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-slate-50 p-4">
                                        {item.image_url ? (
                                            <img
                                                src={item.image_url}
                                                alt={item.name}
                                                className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                                            />
                                        ) : (
                                            <span className="text-xs text-slate-400">
                                                Nema slike
                                            </span>
                                        )}
                                    </div>
                                    {item.proizvodjac?.naziv && (
                                        <span className="block truncate text-[10px] font-bold uppercase tracking-wider text-blue-600">
                                            {item.proizvodjac.naziv}
                                        </span>
                                    )}
                                    <p className="mt-0.5 line-clamp-2 text-sm font-bold text-slate-900 transition-colors group-hover:text-blue-600">
                                        {item.name}
                                    </p>
                                    <p className="mt-2 text-base font-extrabold text-blue-600">
                                        {Number(item.price).toLocaleString("sr-RS")} RSD
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </main>

            <Footer />
        </div>
    );
};