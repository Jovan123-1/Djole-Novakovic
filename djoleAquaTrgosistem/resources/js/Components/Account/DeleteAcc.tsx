import React, { useState } from "react";
import { useForm } from "@inertiajs/react";

export default () => {
    const [showConfirm, setShowConfirm] = useState(false);

    const { data, setData, delete: destroy, processing, errors, reset, clearErrors } = useForm({
        password: "",
    });

    const handleDelete = (e: React.FormEvent) => {
        e.preventDefault();
        destroy(route("settings.delete.account"), {
            preserveScroll: true,
            onSuccess: () => {
                reset();
                setShowConfirm(false);
            },
        });
    };

    const closeModal = () => {
        if (processing) return;
        setShowConfirm(false);
        reset();
        clearErrors();
    };

    return (
        <div className="w-full h-full flex flex-col justify-between">
            <div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-red-200/80 bg-gradient-to-r from-red-50/70 via-red-50/40 to-slate-50 p-4 sm:p-5 mb-7">
                    <div>
                        <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                            Brisanje naloga
                        </h3>
                        <p className="text-sm text-slate-600 mt-0.5">
                            Trajno uklonite svoj nalog i sve povezane podatke iz sistema.
                        </p>
                    </div>
                </div>

                <div className="rounded-2xl border border-red-200/80 bg-red-50/30 p-5 sm:p-6 space-y-4">
                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-wider text-red-700">
                            Šta se dešava kada obrišete nalog?
                        </h4>
                        <p className="text-sm text-slate-700 mt-2">
                            Kada potvrdite brisanje, vaš nalog će biti trajno deaktiviran i uklonjen. Ova radnja se ne može poništiti.
                        </p>
                    </div>

                    <ul className="space-y-2 text-sm text-slate-600 list-disc list-inside">
                        <li>Svi vaši osnovni podaci i sačuvane adrese za dostavu biće uklonjeni.</li>
                        <li>Bićete automatski odjavljeni sa svih uređaja.</li>
                        <li>Nećete moći da se ponovo prijavite sa istim pristupnim podacima.</li>
                    </ul>
                </div>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-slate-500">
                    Pre brisanja naloga biće zatražena potvrda vaše lozinke.
                </p>

                <button
                    type="button"
                    onClick={() => setShowConfirm(true)}
                    className="cursor-pointer rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-red-700"
                >
                    Obriši nalog
                </button>
            </div>

            {showConfirm && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[1px]"
                    onClick={closeModal}
                >
                    <div
                        className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <h3 className="text-lg font-bold text-slate-900">
                            Da li ste sigurni?
                        </h3>
                        <p className="text-sm text-slate-600 mt-1.5">
                            Ova radnja je trajna i ne može se vratiti. Unesite svoju trenutnu lozinku da biste potvrdili brisanje naloga.
                        </p>

                        <form onSubmit={handleDelete} className="mt-5 space-y-4">
                            <div>
                                <label
                                    htmlFor="delete_account_password"
                                    className="block text-sm font-semibold text-slate-700 mb-1.5"
                                >
                                    Trenutna lozinka <span className="text-red-500">*</span>
                                </label>
                                <input
                                    id="delete_account_password"
                                    type="password"
                                    value={data.password}
                                    onChange={(e) => {
                                        setData("password", e.target.value);
                                        clearErrors("password");
                                    }}
                                    placeholder="Unesite vašu lozinku"
                                    autoFocus
                                    className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 bg-white outline-none transition-all ${errors.password
                                        ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                                        : "border-slate-300 focus:border-red-600 focus:ring-2 focus:ring-red-100"
                                        }`}
                                />
                                {errors.password && (
                                    <p className="mt-1 text-xs text-red-600">{errors.password}</p>
                                )}
                            </div>

                            <div className="flex items-center justify-end gap-2.5 pt-2">
                                <button
                                    type="button"
                                    onClick={closeModal}
                                    disabled={processing}
                                    className="cursor-pointer rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 disabled:opacity-50"
                                >
                                    Otkaži
                                </button>
                                <button
                                    type="submit"
                                    disabled={processing || !data.password}
                                    className="cursor-pointer rounded-xl bg-red-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {processing ? "Brisanje..." : "Potvrdi brisanje"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}