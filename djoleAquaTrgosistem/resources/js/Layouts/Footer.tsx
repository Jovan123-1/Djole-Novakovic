import React from "react";
import { router, usePage } from "@inertiajs/react";
import { PageProps } from "@inertiajs/core";
import LogoText from "@/Components/logoText";
import { Kategorija } from "@/Components/CategoryGrid";

type FooterPageProps = PageProps & {
    cate?: Kategorija[];
};

export default function Footer() {
    const { cate = [] } = usePage<FooterPageProps>().props;
    const topCategories = cate.slice(0, 6);

    return (
        <footer className="mt-10 sm:mt-16 w-full border-t border-slate-800 bg-slate-900 text-slate-300">
            <div className="px-3 py-10 sm:px-6 sm:py-12 lg:px-12 xl:px-[100px] 2xl:px-[140px]">
                <div className="grid grid-cols-1 gap-8 sm:gap-10 md:grid-cols-2 lg:grid-cols-12">
                    {/* Brend i opis */}
                    <div className="lg:col-span-4 flex flex-col items-start gap-4">
                        <div
                            onClick={() => router.visit("/")}
                            className="inline-flex max-w-full cursor-pointer items-center overflow-hidden rounded-xl border border-slate-800 bg-slate-800/60 px-3 py-2 sm:px-3.5 transition-colors hover:border-slate-700 hover:bg-slate-800 [&_h1]:text-white [&_span]:text-white [&_p]:text-slate-400"
                        >
                            <LogoText logoSrc="/images/logo vektor.svg" />
                        </div>
                        <p className="max-w-sm text-sm leading-relaxed text-slate-400">
                            Pouzdana gvožđara i snabdevač opremom za vodovod, grejanje,
                            elektroinstalacije, alate i šrafovsku robu za majstore, firme
                            i domaćinstva.
                        </p>
                        <div className="flex flex-wrap items-center gap-2 pt-1">
                            <span className="rounded-full border border-blue-500/20 bg-blue-500/15 px-3 py-1 text-xs font-semibold text-blue-300">
                                Maloprodaja & B2B
                            </span>
                            <span className="rounded-full border border-emerald-500/20 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                                Brza isporuka
                            </span>
                        </div>
                    </div>

                    {/* Kategorije */}
                    <div className="lg:col-span-3">
                        <h3 className="text-xs font-extrabold uppercase tracking-wider text-white">
                            Kategorije
                        </h3>
                        <ul className="mt-4 flex flex-col gap-2.5 text-sm">
                            {topCategories.length > 0 ? (
                                topCategories.map((category) => (
                                    <li key={category.id}>
                                        <button
                                            type="button"
                                            onClick={() => router.visit(`/${category.slug}`)}
                                            className="cursor-pointer text-left text-slate-300 transition-colors duration-150 hover:text-blue-400"
                                        >
                                            {category.name}
                                        </button>
                                    </li>
                                ))
                            ) : (
                                <>
                                    <li>
                                        <button
                                            type="button"
                                            onClick={() => router.visit("/")}
                                            className="cursor-pointer text-slate-300 transition-colors hover:text-blue-400"
                                        >
                                            Svi proizvodi
                                        </button>
                                    </li>
                                </>
                            )}
                        </ul>
                    </div>

                    {/* Nalog i podrška */}
                    <div className="lg:col-span-2">
                        <h3 className="text-xs font-extrabold uppercase tracking-wider text-white">
                            Korisnici
                        </h3>
                        <ul className="mt-4 flex flex-col gap-2.5 text-sm">
                            <li>
                                <button
                                    type="button"
                                    onClick={() => router.visit("/")}
                                    className="cursor-pointer text-slate-300 transition-colors duration-150 hover:text-blue-400"
                                >
                                    Početna
                                </button>
                            </li>
                            <li>
                                <button
                                    type="button"
                                    onClick={() => router.visit("/login")}
                                    className="cursor-pointer text-slate-300 transition-colors duration-150 hover:text-blue-400"
                                >
                                    Prijava
                                </button>
                            </li>
                            <li>
                                <button
                                    type="button"
                                    onClick={() => router.visit("/register")}
                                    className="cursor-pointer text-slate-300 transition-colors duration-150 hover:text-blue-400"
                                >
                                    Registracija
                                </button>
                            </li>
                            <li>
                                <button
                                    type="button"
                                    onClick={() => router.visit("/firma/podaci")}
                                    className="cursor-pointer text-slate-300 transition-colors duration-150 hover:text-blue-400"
                                >
                                    B2B / Podaci o firmi
                                </button>
                            </li>
                        </ul>
                    </div>

                    {/* Kontakt i radno vreme */}
                    <div className="lg:col-span-3">
                        <div className="rounded-2xl border border-slate-800 bg-slate-800/60 p-5">
                            <h3 className="text-xs font-extrabold uppercase tracking-wider text-white">
                                Kontakt &amp; Radno vreme
                            </h3>
                            <div className="mt-3.5 flex flex-col gap-2.5 text-sm text-slate-300">
                                <p>
                                    <span className="block text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                                        Telefon
                                    </span>
                                    <a
                                        href="tel:+381600000000"
                                        className="font-semibold text-white transition-colors hover:text-blue-400"
                                    >
                                        +381 60 000 0000
                                    </a>
                                </p>
                                <p>
                                    <span className="block text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                                        Email
                                    </span>
                                    <a
                                        href="mailto:info@aquatrgosistem.rs"
                                        className="font-semibold text-white transition-colors hover:text-blue-400"
                                    >
                                        info@aquatrgosistem.rs
                                    </a>
                                </p>
                                <div className="border-t border-slate-700/80 pt-2.5 text-xs text-slate-400">
                                    <p className="flex justify-between">
                                        <span>Pon – Pet:</span>
                                        <span className="font-semibold text-slate-200">07:30 – 19:00</span>
                                    </p>
                                    <p className="mt-1 flex justify-between">
                                        <span>Subota:</span>
                                        <span className="font-semibold text-slate-200">08:00 – 15:00</span>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Donja traka */}
            <div className="border-t border-slate-800 bg-slate-950/70 px-3 py-4 sm:px-6 lg:px-12 xl:px-[100px] 2xl:px-[140px]">
                <div className="flex flex-col items-center justify-between gap-2 text-center text-xs text-slate-400 sm:flex-row sm:text-left">
                    <p>
                        © {new Date().getFullYear()} Aqua Trgosistem Gvožđara. Sva prava zadržana.
                    </p>
                    <p className="text-slate-500">
                        Kvalitetan alat, vodovod i oprema na jednom mestu
                    </p>
                </div>
            </div>
        </footer>
    );
}
