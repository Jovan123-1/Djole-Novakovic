import React from "react";
import { router, useForm } from "@inertiajs/react";
import LogoText from "@/Components/UI/LogoText";

export default () => {
    const { data, setData, post, processing, errors } = useForm({
        company_name: "",
        pib: "",
        mb: "",
        legal_address: "",
        city: "",
        postal_code: "",
        country: "Srbija",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post("/firma/dodaj");
    };

    const handleLogout = () => {
        router.post("/logout");
    };

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-3 py-6 sm:px-6 sm:py-10">
            <div className="mb-5 sm:mb-6 max-w-full">
                <LogoText logoSrc="/images/logo vektor.svg" />
            </div>

            <div className="w-full max-w-lg rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xl ring-1 ring-slate-900/5 sm:p-8">
                <div className="mb-6 border-b border-slate-100 pb-4">
                    <span className="inline-flex items-center rounded-lg border border-blue-100 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                        B2B Registracija
                    </span>
                    <h1 className="mt-2.5 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                        Podaci o firmi
                    </h1>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500 sm:text-sm">
                        Da biste nastavili sa pregledom kataloga i B2B poručivanjem, potrebno je da unesete podatke vašeg pravnog lica.
                    </p>
                </div>

                <form onSubmit={handleSubmit} method="post" className="flex flex-col gap-4">
                    {/* Naziv firme */}
                    <div className="flex flex-col gap-1.5">
                        <label
                            htmlFor="company_name"
                            className="text-xs font-semibold text-slate-700"
                        >
                            Naziv firme <span className="text-rose-500">*</span>
                        </label>
                        <div className="flex w-full items-center rounded-xl border border-slate-200 bg-slate-50/80 px-2.5 py-2 shadow-xs transition-all duration-200 focus-within:border-blue-600 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-100">
                            <input
                                id="company_name"
                                type="text"
                                value={data.company_name}
                                onChange={(e) => setData("company_name", e.target.value)}
                                placeholder="Npr. Aqua Trgosistem d.o.o."
                                className="w-full border-none bg-transparent px-1 text-sm text-slate-800 placeholder-slate-400 outline-none focus:border-none focus:outline-none focus:ring-0"
                            />
                        </div>
                        {errors.company_name && (
                            <p className="text-xs font-medium text-rose-600">
                                {errors.company_name}
                            </p>
                        )}
                    </div>

                    {/* PIB i Matični broj */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="flex flex-col gap-1.5">
                            <label
                                htmlFor="pib"
                                className="text-xs font-semibold text-slate-700"
                            >
                                PIB <span className="text-rose-500">*</span>
                            </label>
                            <div className="flex w-full items-center rounded-xl border border-slate-200 bg-slate-50/80 px-2.5 py-2 shadow-xs transition-all duration-200 focus-within:border-blue-600 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-100">
                                <input
                                    id="pib"
                                    type="text"
                                    value={data.pib}
                                    onChange={(e) => setData("pib", e.target.value)}
                                    placeholder="9 cifara"
                                    className="w-full border-none bg-transparent px-1 text-sm text-slate-800 placeholder-slate-400 outline-none focus:border-none focus:outline-none focus:ring-0"
                                />
                            </div>
                            {errors.pib && (
                                <p className="text-xs font-medium text-rose-600">
                                    {errors.pib}
                                </p>
                            )}
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label
                                htmlFor="mb"
                                className="text-xs font-semibold text-slate-700"
                            >
                                Matični broj (MB) <span className="text-rose-500">*</span>
                            </label>
                            <div className="flex w-full items-center rounded-xl border border-slate-200 bg-slate-50/80 px-2.5 py-2 shadow-xs transition-all duration-200 focus-within:border-blue-600 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-100">
                                <input
                                    id="mb"
                                    type="text"
                                    value={data.mb}
                                    onChange={(e) => setData("mb", e.target.value)}
                                    placeholder="8 cifara"
                                    className="w-full border-none bg-transparent px-1 text-sm text-slate-800 placeholder-slate-400 outline-none focus:border-none focus:outline-none focus:ring-0"
                                />
                            </div>
                            {errors.mb && (
                                <p className="text-xs font-medium text-rose-600">
                                    {errors.mb}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Adresa sedišta */}
                    <div className="flex flex-col gap-1.5">
                        <label
                            htmlFor="legal_address"
                            className="text-xs font-semibold text-slate-700"
                        >
                            Adresa sedišta <span className="text-rose-500">*</span>
                        </label>
                        <div className="flex w-full items-center rounded-xl border border-slate-200 bg-slate-50/80 px-2.5 py-2 shadow-xs transition-all duration-200 focus-within:border-blue-600 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-100">
                            <input
                                id="legal_address"
                                type="text"
                                value={data.legal_address}
                                onChange={(e) => setData("legal_address", e.target.value)}
                                placeholder="Ulica i broj"
                                className="w-full border-none bg-transparent px-1 text-sm text-slate-800 placeholder-slate-400 outline-none focus:border-none focus:outline-none focus:ring-0"
                            />
                        </div>
                        {errors.legal_address && (
                            <p className="text-xs font-medium text-rose-600">
                                {errors.legal_address}
                            </p>
                        )}
                    </div>

                    {/* Grad i Poštanski broj */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <div className="flex flex-col gap-1.5 sm:col-span-2">
                            <label
                                htmlFor="city"
                                className="text-xs font-semibold text-slate-700"
                            >
                                Grad <span className="text-rose-500">*</span>
                            </label>
                            <div className="flex w-full items-center rounded-xl border border-slate-200 bg-slate-50/80 px-2.5 py-2 shadow-xs transition-all duration-200 focus-within:border-blue-600 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-100">
                                <input
                                    id="city"
                                    type="text"
                                    value={data.city}
                                    onChange={(e) => setData("city", e.target.value)}
                                    placeholder="Npr. Kragujevac"
                                    className="w-full border-none bg-transparent px-1 text-sm text-slate-800 placeholder-slate-400 outline-none focus:border-none focus:outline-none focus:ring-0"
                                />
                            </div>
                            {errors.city && (
                                <p className="text-xs font-medium text-rose-600">
                                    {errors.city}
                                </p>
                            )}
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label
                                htmlFor="postal_code"
                                className="text-xs font-semibold text-slate-700"
                            >
                                Poštanski broj <span className="text-rose-500">*</span>
                            </label>
                            <div className="flex w-full items-center rounded-xl border border-slate-200 bg-slate-50/80 px-2.5 py-2 shadow-xs transition-all duration-200 focus-within:border-blue-600 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-100">
                                <input
                                    id="postal_code"
                                    type="text"
                                    value={data.postal_code}
                                    onChange={(e) => setData("postal_code", e.target.value)}
                                    placeholder="34000"
                                    className="w-full border-none bg-transparent px-1 text-sm text-slate-800 placeholder-slate-400 outline-none focus:border-none focus:outline-none focus:ring-0"
                                />
                            </div>
                            {errors.postal_code && (
                                <p className="text-xs font-medium text-rose-600">
                                    {errors.postal_code}
                                </p>
                            )}
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={processing}
                        className="mt-2 w-full cursor-pointer rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-blue-700 hover:shadow-md active:scale-[0.99] focus:outline-none focus:ring-4 focus:ring-blue-100 disabled:opacity-60"
                    >
                        {processing ? "Čuvanje podataka..." : "Sačuvaj podatke o firmi"}
                    </button>
                </form>

                <div className="mt-5 border-t border-slate-100 pt-4 text-center">
                    <button
                        type="button"
                        onClick={handleLogout}
                        className="cursor-pointer text-xs font-medium text-slate-500 transition-colors hover:text-rose-600"
                    >
                        Odjavi se sa naloga
                    </button>
                </div>
            </div>
        </div>
    );
};