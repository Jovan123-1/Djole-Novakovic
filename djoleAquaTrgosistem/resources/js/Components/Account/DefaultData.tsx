import React from "react";
import { router, useForm } from "@inertiajs/react";
import { Korisnik } from "@/types/models";

interface OsnovniPodaciProps {
    user: Korisnik;
}

export default function OsnovniPodaci({ user }: OsnovniPodaciProps) {
    const { data, setData, put, processing, errors, recentlySuccessful, isDirty, reset } = useForm({
        first_name: user.first_name || "",
        last_name: user.last_name || "",
        email: user.email || "",
        phone: user.phone || "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('settings.update'), {
            preserveScroll: true,
        });
    }

    const errorM = Object.values(errors)[0];

    const initials = `${user.first_name?.charAt(0) || ""}${user.last_name?.charAt(0) || ""}`.toUpperCase();

    const formattedDate = user.created_at
        ? new Date(user.created_at).toLocaleDateString("sr-RS", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
        })
        : null;

    return (
        <div className="w-full h-full flex flex-col justify-between">
            <div>
                {/* Gornja kartica sa profilom korisnika */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-gradient-to-r from-slate-50 via-blue-50/40 to-slate-50 p-4 sm:p-5 mb-7">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white font-bold text-lg flex items-center justify-center shadow-sm shrink-0">
                            {initials || "K"}
                        </div>
                        <div>
                            <div className="flex flex-wrap items-center gap-2">
                                <h3 className="text-lg sm:text-xl font-bold text-slate-900 capitalize">
                                    {user.first_name} {user.last_name}
                                </h3>
                                <span className="inline-flex items-center rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
                                    {user.user_type === "pravno_lice" ? "Pravno lice (B2B)" : "Fizičko lice"}
                                </span>
                                {Number(user.is_active) === 1 && (
                                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                        Aktivan nalog
                                    </span>
                                )}
                            </div>
                            <p className="text-sm text-slate-500 mt-0.5">
                                {user.email}
                                {formattedDate && (
                                    <span className="hidden sm:inline"> • Član od {formattedDate}</span>
                                )}
                            </p>
                        </div>
                    </div>

                    {Number(user.discount_percentage) > 0 && (
                        <div className="rounded-xl border border-orange-200 bg-orange-50 px-3.5 py-2 text-left sm:text-right shrink-0">
                            <span className="block text-[11px] font-semibold uppercase tracking-wider text-orange-600">
                                Vaš stalni popust
                            </span>
                            <span className="text-lg font-extrabold text-orange-700">
                                {user.discount_percentage}%
                            </span>
                        </div>
                    )}
                </div>

                {/* Poruke greške / uspeha */}
                {errorM && (
                    <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                        {errorM}
                    </div>
                )}

                {recentlySuccessful && (
                    <div className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
                        Osnovni podaci su uspešno sačuvani.
                    </div>
                )}

                {/* Forma podeljena u 2 vizuelne celine */}
                <form id="osnovni-podaci-form" onSubmit={handleSubmit} className="space-y-6">
                    <div className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-4 sm:p-5">
                        <div className="mb-4">
                            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-700">
                                Lični podaci
                            </h4>
                            <p className="text-xs text-slate-500 mt-0.5">
                                Ime i prezime koji se prikazuju na vašem profilu i porudžbinama.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label
                                    htmlFor="first_name"
                                    className="block text-sm font-semibold text-slate-700 mb-1.5"
                                >
                                    Ime <span className="text-red-500">*</span>
                                </label>
                                <input
                                    id="first_name"
                                    type="text"
                                    name="first_name"
                                    value={data.first_name}
                                    onChange={(e) => setData("first_name", e.target.value)}
                                    className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 bg-white shadow-2xs outline-none transition-all ${errors.first_name
                                        ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                                        : "border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                                        }`}
                                    placeholder="Unesite ime"
                                />
                                {errors.first_name && (
                                    <p className="mt-1 text-xs text-red-600">{errors.first_name}</p>
                                )}
                            </div>

                            <div>
                                <label
                                    htmlFor="last_name"
                                    className="block text-sm font-semibold text-slate-700 mb-1.5"
                                >
                                    Prezime <span className="text-red-500">*</span>
                                </label>
                                <input
                                    id="last_name"
                                    type="text"
                                    name="last_name"
                                    value={data.last_name}
                                    onChange={(e) => setData("last_name", e.target.value)}
                                    className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 bg-white shadow-2xs outline-none transition-all ${errors.last_name
                                        ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                                        : "border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                                        }`}
                                    placeholder="Unesite prezime"
                                />
                                {errors.last_name && (
                                    <p className="mt-1 text-xs text-red-600">{errors.last_name}</p>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-4 sm:p-5">
                        <div className="mb-4">
                            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-700">
                                Kontakt informacije
                            </h4>
                            <p className="text-xs text-slate-500 mt-0.5">
                                Koriste se za prijavu na nalog, potvrde porudžbina i kontakt kurirske službe.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label
                                    htmlFor="email"
                                    className="block text-sm font-semibold text-slate-700 mb-1.5"
                                >
                                    Email adresa <span className="text-red-500">*</span>
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    value={data.email}
                                    onChange={(e) => setData("email", e.target.value)}
                                    className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 bg-white shadow-2xs outline-none transition-all ${errors.email
                                        ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                                        : "border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                                        }`}
                                    placeholder="vas.email@primer.rs"
                                />
                                {errors.email && (
                                    <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                                )}
                            </div>

                            <div>
                                <label
                                    htmlFor="phone"
                                    className="block text-sm font-semibold text-slate-700 mb-1.5"
                                >
                                    Broj telefona
                                </label>
                                <input
                                    id="phone"
                                    type="tel"
                                    name="phone"
                                    value={data.phone}
                                    onChange={(e) => setData("phone", e.target.value)}
                                    className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 bg-white shadow-2xs outline-none transition-all ${errors.phone
                                        ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                                        : "border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                                        }`}
                                    placeholder="06X XXX XXXX"
                                />
                                {errors.phone && (
                                    <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                                )}
                            </div>
                        </div>
                    </div>
                </form>
            </div>

            {/* Donja akciona traka uz dno panela */}
            <div className="mt-8 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-slate-500">
                    {isDirty
                        ? "Imate nesačuvane izmene na profilu."
                        : "Svi podaci su ažurirani."}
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
                        form="osnovni-podaci-form"
                        disabled={processing || !isDirty}
                        className="cursor-pointer rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {processing ? "Čuvanje..." : "Sačuvaj izmene"}
                    </button>
                </div>
            </div>
        </div>
    );
}