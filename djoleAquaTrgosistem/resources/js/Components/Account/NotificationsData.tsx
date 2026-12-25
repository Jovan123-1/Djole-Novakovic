import React from "react";
import { router, useForm } from "@inertiajs/react";
import { Korisnik, PodesavanjaObavestenja } from "@/types/models";

interface NotificationsDataProps {
    user: Korisnik;
    preferences: PodesavanjaObavestenja;
}

type PrefKey = "order_updates" | "promotions" | "newsletter" | "b2b_invoices" | "wishlist_alerts";

export default function NotificationsData({ user, preferences }: NotificationsDataProps) {
    const isPravnoLice = user.user_type === "pravno_lice";
    const isVerified = Boolean(user.email_verified_at);

    const { data, setData, put, processing, errors, recentlySuccessful, isDirty, reset } = useForm({
        order_updates: Boolean(preferences?.order_updates ?? true),
        promotions: Boolean(preferences?.promotions ?? true),
        newsletter: Boolean(preferences?.newsletter ?? false),
        b2b_invoices: Boolean(preferences?.b2b_invoices ?? true),
        wishlist_alerts: Boolean(preferences?.wishlist_alerts ?? true),
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route("settings.notifications.update"), {
            preserveScroll: true,
        });
    };

    const options: { key: PrefKey; title: string; description: string; hidden?: boolean }[] = [
        {
            key: "order_updates",
            title: "Status porudžbina i isporuke",
            description: "Obaveštenja kada se porudžbina potvrdi, pošalje kurirskom službom ili isporuči.",
        },
        {
            key: "wishlist_alerts",
            title: "Artikli iz liste želja",
            description: "Upozorenja kada proizvodi sa vaše liste želja ponovo budu na stanju ili na popustu.",
        },
        {
            key: "b2b_invoices",
            title: "Fakture i B2B dokumentacija",
            description: "Slanje predračuna, elektronskih faktura i obaveštenja o roku plaćanja.",
            hidden: !isPravnoLice,
        },
        {
            key: "promotions",
            title: "Akcije i sezonske ponude",
            description: "Informacije o sniženjima alata, materijala za vodovod, grejanje i auto programa.",
        },
        {
            key: "newsletter",
            title: "Katalozi i noviteti",
            description: "Povremeni pregled novih proizvoda i saveta za radionicu i gradilište.",
        },
    ];

    const errorM = Object.values(errors)[0];

    return (
        <div className="w-full h-full flex flex-col justify-between min-h-0">
            <div className="flex-1 min-h-0 overflow-y-auto pr-1">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-gradient-to-r from-slate-50 via-blue-50/40 to-slate-50 p-4 sm:p-5 mb-7">
                    <div>
                        <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                                Obaveštenja
                            </h3>
                            <span
                                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                    isVerified
                                        ? "bg-emerald-100 text-emerald-700"
                                        : "bg-amber-100 text-amber-700"
                                }`}
                            >
                                <span
                                    className={`w-1.5 h-1.5 rounded-full ${
                                        isVerified ? "bg-emerald-500" : "bg-amber-500"
                                    }`}
                                />
                                {isVerified ? "Email verifikovan" : "Email nije verifikovan"}
                            </span>
                        </div>
                        <p className="text-sm text-slate-500 mt-0.5">
                            Upravljajte porukama koje primate na adresu{" "}
                            <span className="font-semibold text-slate-700">{user.email}</span>.
                        </p>
                    </div>

                    {!isVerified && (
                        <button
                            type="button"
                            onClick={() => router.post(route("verification.send"), {}, { preserveScroll: true })}
                            className="cursor-pointer rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-800 transition-colors hover:bg-amber-100 shrink-0"
                        >
                            Pošalji verifikacioni mejl
                        </button>
                    )}
                </div>

                {errorM && (
                    <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                        {errorM}
                    </div>
                )}

                {recentlySuccessful && (
                    <div className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
                        Podešavanja obaveštenja su uspešno sačuvana.
                    </div>
                )}

                <form id="obavestenja-form" onSubmit={handleSubmit} className="space-y-3">
                    {options
                        .filter((opt) => !opt.hidden)
                        .map((opt) => {
                            const checked = data[opt.key];

                            return (
                                <label
                                    key={opt.key}
                                    htmlFor={`pref_${opt.key}`}
                                    className="flex cursor-pointer items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-slate-50/50 p-4 sm:p-5 transition-colors hover:border-slate-300 hover:bg-white"
                                >
                                    <div>
                                        <span className="block text-sm font-bold text-slate-900">
                                            {opt.title}
                                        </span>
                                        <span className="block text-xs text-slate-500 mt-0.5">
                                            {opt.description}
                                        </span>
                                    </div>

                                    <div className="relative inline-flex shrink-0 items-center">
                                        <input
                                            id={`pref_${opt.key}`}
                                            type="checkbox"
                                            checked={checked}
                                            onChange={(e) => setData(opt.key, e.target.checked)}
                                            className="peer sr-only"
                                        />
                                        <div className="h-6 w-11 rounded-full bg-slate-300 transition-colors peer-checked:bg-blue-600 peer-focus:ring-4 peer-focus:ring-blue-100 after:content-[''] after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow-xs after:transition-transform peer-checked:after:translate-x-5" />
                                    </div>
                                </label>
                            );
                        })}
                </form>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 shrink-0">
                <p className="text-xs text-slate-500">
                    {isDirty
                        ? "Imate nesačuvane izmene podešavanja obaveštenja."
                        : "Podešavanja obaveštenja su ažurirana."}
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
                        form="obavestenja-form"
                        disabled={processing || !isDirty}
                        className="cursor-pointer rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {processing ? "Čuvanje..." : "Sačuvaj podešavanja"}
                    </button>
                </div>
            </div>
        </div>
    );
}
