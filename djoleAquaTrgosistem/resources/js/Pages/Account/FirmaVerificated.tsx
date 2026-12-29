import React from "react";
import { router } from "@inertiajs/react";
import LogoText from "@/Components/UI/LogoText";

interface Props {
    company_name?: string;
    pib?: string;
}

export default ({ company_name, pib }: Props) => {
    const handleRefresh = () => {
        router.reload();
    };

    const handleLogout = () => {
        router.post("/logout");
    };

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-3 py-6 sm:px-6 sm:py-10">
            <div className="mb-5 max-w-full sm:mb-6">
                <LogoText logoSrc="/images/logo vektor.svg" />
            </div>

            <div className="w-full max-w-lg rounded-2xl border border-slate-200/80 bg-white p-5 text-center shadow-xl ring-1 ring-slate-900/5 sm:p-8">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-100 bg-amber-50 text-amber-600">
                    <svg
                        className="h-7 w-7"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                    </svg>
                </div>

                <span className="inline-flex items-center rounded-lg border border-amber-100 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">
                    Čeka se verifikacija
                </span>

                <h1 className="mt-3 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                    Nalog je na proveri
                </h1>

                <p className="mt-2 text-xs leading-relaxed text-slate-500 sm:text-sm">
                    Vaši podaci su uspešno sačuvani i prosleđeni našem timu na
                    proveru. Čim administrator odobri vaš B2B nalog, dobićete
                    pun pristup katalogu i poručivanju.
                </p>

                {(company_name || pib) && (
                    <div className="mt-5 rounded-xl border border-slate-100 bg-slate-50/80 p-3.5 text-left text-xs sm:text-sm">
                        {company_name && (
                            <p className="text-slate-600">
                                <span className="font-semibold text-slate-800">
                                    Firma:
                                </span>{" "}
                                {company_name}
                            </p>
                        )}
                        {pib && (
                            <p className="mt-1 text-slate-600">
                                <span className="font-semibold text-slate-800">
                                    PIB:
                                </span>{" "}
                                {pib}
                            </p>
                        )}
                    </div>
                )}

                <button
                    type="button"
                    onClick={handleRefresh}
                    className="mt-6 w-full cursor-pointer rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-blue-700 hover:shadow-md active:scale-[0.99] focus:outline-none focus:ring-4 focus:ring-blue-100"
                >
                    Proveri status naloga
                </button>

                <div className="mt-5 border-t border-slate-100 pt-4">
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