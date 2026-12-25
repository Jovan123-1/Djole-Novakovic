import React, { useEffect } from "react";
import { useForm } from "@inertiajs/react";
import { Korisnik, PodaciOFirmi } from "@/types/models";

interface CompanyDataProps {
    user: Korisnik;
    firma: PodaciOFirmi | null;
}

export default function CompanyData({ user, firma }: CompanyDataProps) {
    const { data, setData, put, processing, errors, recentlySuccessful, isDirty, reset } = useForm({
        company_name: firma?.company_name || "",
        pib: firma?.pib || "",
        mb: firma?.mb || "",
        legal_address: firma?.legal_address || "",
        city: firma?.city || "",
        postal_code: firma?.postal_code || "",
    });

    useEffect(() => {
        setData({
            company_name: firma?.company_name || "",
            pib: firma?.pib || "",
            mb: firma?.mb || "",
            legal_address: firma?.legal_address || "",
            city: firma?.city || "",
            postal_code: firma?.postal_code || "",
        });
    }, [firma]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route("settings.firma.update"), {
            preserveScroll: true,
        });
    };

    const errorM = Object.values(errors)[0];
    const isApproved = Number(user.is_approved_b2b) === 1;
    const initials = (firma?.company_name || "B2B")
        .split(/\s+/)
        .slice(0, 2)
        .map((w) => w.charAt(0).toUpperCase())
        .join("");

    return (
        <div className="w-full h-full flex flex-col justify-between min-h-0">
            <div className="flex-1 min-h-0 overflow-y-auto pr-1">
                {/* Gornja kartica sa podacima firme */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-gradient-to-r from-slate-50 via-blue-50/40 to-slate-50 p-4 sm:p-5 mb-7">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white font-bold text-lg flex items-center justify-center shadow-sm shrink-0">
                            {initials || "B2"}
                        </div>
                        <div>
                            <div className="flex flex-wrap items-center gap-2">
                                <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                                    {firma?.company_name || "Podaci o firmi"}
                                </h3>
                                <span
                                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                        isApproved
                                            ? "bg-emerald-100 text-emerald-700"
                                            : "bg-amber-100 text-amber-700"
                                    }`}
                                >
                                    <span
                                        className={`w-1.5 h-1.5 rounded-full ${
                                            isApproved ? "bg-emerald-500" : "bg-amber-500"
                                        }`}
                                    />
                                    {isApproved ? "Odobren B2B nalog" : "Na čekanju B2B odobrenja"}
                                </span>
                            </div>
                            <p className="text-sm text-slate-500 mt-0.5">
                                {firma
                                    ? `PIB: ${firma.pib} • MB: ${firma.mb}`
                                    : "Unesite podatke vašeg pravnog lica za izdavanje računa i B2B kupovinu."}
                            </p>
                        </div>
                    </div>

                    {Number(user.discount_percentage) > 0 && (
                        <div className="rounded-xl border border-orange-200 bg-orange-50 px-3.5 py-2 text-left sm:text-right shrink-0">
                            <span className="block text-[11px] font-semibold uppercase tracking-wider text-orange-600">
                                B2B rabat
                            </span>
                            <span className="text-lg font-extrabold text-orange-700">
                                {user.discount_percentage}%
                            </span>
                        </div>
                    )}
                </div>

                {errorM && (
                    <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                        {errorM}
                    </div>
                )}

                {recentlySuccessful && (
                    <div className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
                        Podaci o firmi su uspešno sačuvani.
                    </div>
                )}

                <form id="firma-podaci-form" onSubmit={handleSubmit} className="space-y-6">
                    <div className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-4 sm:p-5">
                        <div className="mb-4">
                            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-700">
                                Identifikacija pravnog lica
                            </h4>
                            <p className="text-xs text-slate-500 mt-0.5">
                                Zvanični podaci koji se koriste za fakturisanje i predračune.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="md:col-span-2">
                                <label
                                    htmlFor="company_name"
                                    className="block text-sm font-semibold text-slate-700 mb-1.5"
                                >
                                    Naziv firme <span className="text-red-500">*</span>
                                </label>
                                <input
                                    id="company_name"
                                    type="text"
                                    value={data.company_name}
                                    onChange={(e) => setData("company_name", e.target.value)}
                                    className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 bg-white shadow-2xs outline-none transition-all ${
                                        errors.company_name
                                            ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                                            : "border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                                    }`}
                                    placeholder="Npr. Aqua Trgosistem d.o.o."
                                />
                                {errors.company_name && (
                                    <p className="mt-1 text-xs text-red-600">{errors.company_name}</p>
                                )}
                            </div>

                            <div>
                                <label
                                    htmlFor="pib"
                                    className="block text-sm font-semibold text-slate-700 mb-1.5"
                                >
                                    PIB <span className="text-red-500">*</span>
                                </label>
                                <input
                                    id="pib"
                                    type="text"
                                    value={data.pib}
                                    onChange={(e) => setData("pib", e.target.value)}
                                    className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 bg-white shadow-2xs outline-none transition-all ${
                                        errors.pib
                                            ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                                            : "border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                                    }`}
                                    placeholder="9 cifara"
                                />
                                {errors.pib && (
                                    <p className="mt-1 text-xs text-red-600">{errors.pib}</p>
                                )}
                            </div>

                            <div>
                                <label
                                    htmlFor="mb"
                                    className="block text-sm font-semibold text-slate-700 mb-1.5"
                                >
                                    Matični broj (MB) <span className="text-red-500">*</span>
                                </label>
                                <input
                                    id="mb"
                                    type="text"
                                    value={data.mb}
                                    onChange={(e) => setData("mb", e.target.value)}
                                    className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 bg-white shadow-2xs outline-none transition-all ${
                                        errors.mb
                                            ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                                            : "border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                                    }`}
                                    placeholder="8 cifara"
                                />
                                {errors.mb && (
                                    <p className="mt-1 text-xs text-red-600">{errors.mb}</p>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-4 sm:p-5">
                        <div className="mb-4">
                            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-700">
                                Sedište firme
                            </h4>
                            <p className="text-xs text-slate-500 mt-0.5">
                                Adresa sedišta firme koja stoji u APR-u i na fakturama.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="md:col-span-3">
                                <label
                                    htmlFor="legal_address"
                                    className="block text-sm font-semibold text-slate-700 mb-1.5"
                                >
                                    Adresa sedišta <span className="text-red-500">*</span>
                                </label>
                                <input
                                    id="legal_address"
                                    type="text"
                                    value={data.legal_address}
                                    onChange={(e) => setData("legal_address", e.target.value)}
                                    className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 bg-white shadow-2xs outline-none transition-all ${
                                        errors.legal_address
                                            ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                                            : "border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                                    }`}
                                    placeholder="Ulica i broj"
                                />
                                {errors.legal_address && (
                                    <p className="mt-1 text-xs text-red-600">{errors.legal_address}</p>
                                )}
                            </div>

                            <div className="md:col-span-2">
                                <label
                                    htmlFor="firma_city"
                                    className="block text-sm font-semibold text-slate-700 mb-1.5"
                                >
                                    Grad <span className="text-red-500">*</span>
                                </label>
                                <input
                                    id="firma_city"
                                    type="text"
                                    value={data.city}
                                    onChange={(e) => setData("city", e.target.value)}
                                    className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 bg-white shadow-2xs outline-none transition-all ${
                                        errors.city
                                            ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                                            : "border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                                    }`}
                                    placeholder="Npr. Kragujevac"
                                />
                                {errors.city && (
                                    <p className="mt-1 text-xs text-red-600">{errors.city}</p>
                                )}
                            </div>

                            <div>
                                <label
                                    htmlFor="firma_postal_code"
                                    className="block text-sm font-semibold text-slate-700 mb-1.5"
                                >
                                    Poštanski broj <span className="text-red-500">*</span>
                                </label>
                                <input
                                    id="firma_postal_code"
                                    type="text"
                                    value={data.postal_code}
                                    onChange={(e) => setData("postal_code", e.target.value)}
                                    className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 bg-white shadow-2xs outline-none transition-all ${
                                        errors.postal_code
                                            ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                                            : "border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                                    }`}
                                    placeholder="34000"
                                />
                                {errors.postal_code && (
                                    <p className="mt-1 text-xs text-red-600">{errors.postal_code}</p>
                                )}
                            </div>
                        </div>
                    </div>
                </form>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 shrink-0">
                <p className="text-xs text-slate-500">
                    {isDirty
                        ? "Imate nesačuvane izmene podataka o firmi."
                        : "Podaci o firmi su ažurirani."}
                </p>

                <div className="flex items-center gap-2.5">
                    {isDirty && (
                        <button
                            type="button"
                            onClick={() => reset()}
                            disabled={processing}
                            className="cursor-pointer rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100"
                        >
                            Otkaži
                        </button>
                    )}

                    <button
                        type="submit"
                        form="firma-podaci-form"
                        disabled={processing || !isDirty}
                        className="cursor-pointer rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {processing ? "Čuvanje..." : "Sačuvaj podatke o firmi"}
                    </button>
                </div>
            </div>
        </div>
    );
}
