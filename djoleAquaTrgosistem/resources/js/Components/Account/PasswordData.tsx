import React, { useState } from "react";
import { useForm } from "@inertiajs/react";

export default function PasswordData() {
    const [showCurrent, setShowCurrent] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const { data, setData, put, processing, errors, recentlySuccessful, isDirty, reset } = useForm({
        current_password: "",
        password: "",
        password_confirmation: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route("settings.password.update"), {
            preserveScroll: true,
            onSuccess: () => reset(),
        });
    };

    const errorM = Object.values(errors)[0];

    return (
        <div className="w-full h-full flex flex-col justify-between min-h-0">
            <div className="flex-1 min-h-0 overflow-y-auto pr-1">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-gradient-to-r from-slate-50 via-blue-50/40 to-slate-50 p-4 sm:p-5 mb-7">
                    <div>
                        <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                            Promena lozinke
                        </h3>
                        <p className="text-sm text-slate-500 mt-0.5">
                            Koristite sigurnu lozinku koju ne upotrebljavate na drugim sajtovima.
                        </p>
                    </div>
                </div>

                {errorM && (
                    <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                        {errorM}
                    </div>
                )}

                {recentlySuccessful && (
                    <div className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
                        Vaša lozinka je uspešno promenjena.
                    </div>
                )}

                <form id="lozinka-form" onSubmit={handleSubmit} className="space-y-6">
                    <div className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-4 sm:p-5 space-y-4">
                        <div className="mb-2">
                            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-700">
                                Sigurnost naloga
                            </h4>
                            <p className="text-xs text-slate-500 mt-0.5">
                                Nova lozinka mora imati najmanje 8 karaktera i ne sme biti ista kao poslednjih 5 korišćenih lozinki.
                            </p>
                        </div>

                        <div>
                            <label
                                htmlFor="current_password"
                                className="block text-sm font-semibold text-slate-700 mb-1.5"
                            >
                                Trenutna lozinka <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <input
                                    id="current_password"
                                    type={showCurrent ? "text" : "password"}
                                    value={data.current_password}
                                    onChange={(e) => setData("current_password", e.target.value)}
                                    autoComplete="current-password"
                                    placeholder="Unesite trenutnu lozinku"
                                    className={`w-full rounded-xl border px-3.5 py-2.5 pr-20 text-sm text-slate-900 bg-white shadow-2xs outline-none transition-all ${
                                        errors.current_password
                                            ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                                            : "border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                                    }`}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowCurrent((prev) => !prev)}
                                    className="cursor-pointer absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-500 hover:text-blue-600"
                                >
                                    {showCurrent ? "Sakrij" : "Prikaži"}
                                </button>
                            </div>
                            {errors.current_password && (
                                <p className="mt-1 text-xs text-red-600">{errors.current_password}</p>
                            )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label
                                    htmlFor="new_password"
                                    className="block text-sm font-semibold text-slate-700 mb-1.5"
                                >
                                    Nova lozinka <span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                    <input
                                        id="new_password"
                                        type={showNew ? "text" : "password"}
                                        value={data.password}
                                        onChange={(e) => setData("password", e.target.value)}
                                        autoComplete="new-password"
                                        placeholder="Najmanje 8 karaktera"
                                        className={`w-full rounded-xl border px-3.5 py-2.5 pr-20 text-sm text-slate-900 bg-white shadow-2xs outline-none transition-all ${
                                            errors.password
                                                ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                                                : "border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                                        }`}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowNew((prev) => !prev)}
                                        className="cursor-pointer absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-500 hover:text-blue-600"
                                    >
                                        {showNew ? "Sakrij" : "Prikaži"}
                                    </button>
                                </div>
                                {errors.password && (
                                    <p className="mt-1 text-xs text-red-600">{errors.password}</p>
                                )}
                            </div>

                            <div>
                                <label
                                    htmlFor="password_confirmation"
                                    className="block text-sm font-semibold text-slate-700 mb-1.5"
                                >
                                    Potvrda nove lozinke <span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                    <input
                                        id="password_confirmation"
                                        type={showConfirm ? "text" : "password"}
                                        value={data.password_confirmation}
                                        onChange={(e) => setData("password_confirmation", e.target.value)}
                                        autoComplete="new-password"
                                        placeholder="Ponovite novu lozinku"
                                        className={`w-full rounded-xl border px-3.5 py-2.5 pr-20 text-sm text-slate-900 bg-white shadow-2xs outline-none transition-all ${
                                            errors.password_confirmation
                                                ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                                                : "border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                                        }`}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirm((prev) => !prev)}
                                        className="cursor-pointer absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-500 hover:text-blue-600"
                                    >
                                        {showConfirm ? "Sakrij" : "Prikaži"}
                                    </button>
                                </div>
                                {errors.password_confirmation && (
                                    <p className="mt-1 text-xs text-red-600">
                                        {errors.password_confirmation}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                </form>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 shrink-0">
                <p className="text-xs text-slate-500">
                    {isDirty
                        ? "Popunite sva polja i potvrdite promenu lozinke."
                        : "Lozinka nije menjana."}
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
                        form="lozinka-form"
                        disabled={
                            processing ||
                            !data.current_password ||
                            !data.password ||
                            !data.password_confirmation
                        }
                        className="cursor-pointer rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {processing ? "Čuvanje..." : "Promeni lozinku"}
                    </button>
                </div>
            </div>
        </div>
    );
}
