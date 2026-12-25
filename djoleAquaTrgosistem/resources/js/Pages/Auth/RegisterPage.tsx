import React from "react";
import IconButton from "@/Components/UI/IconButton";
import { router, useForm } from "@inertiajs/react";

export default function Register() {
    const { data, setData, post, processing, errors } = useForm({
        first_name: "",
        last_name: "",
        email: "",
        phone: "",
        user_type: "fizicko_lice" as "fizicko_lice" | "pravno_lice",
        password: "",
        password_confirmation: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post("/register");
    };

    const errorMessage = Object.values(errors)[0];

    return (
        <div className="min-h-screen w-full bg-slate-100 bg-repeat bg-[length:120px_auto] flex items-center justify-center p-3 sm:p-6 md:p-8">
            <div className="w-full max-w-6xl md:min-h-[580px] rounded-2xl bg-white shadow-xl border border-slate-200 overflow-hidden flex flex-col md:flex-row">
                {/* Leva strana - Logo */}
                <div className="w-full md:w-5/12 bg-white flex items-center justify-center p-6 sm:p-10 md:p-12 border-b md:border-b-0 md:border-r border-slate-100">
                    <img
                        src="/images/logo vektor.svg"
                        alt="Logo Aqua Trgosistem"
                        className="w-28 h-28 sm:w-40 sm:h-40 md:w-52 md:h-52 object-contain"
                    />
                </div>

                {/* Desna strana - Forma */}
                <div className="w-full md:w-7/12 bg-white p-5 sm:p-8 lg:p-12 flex flex-col justify-center gap-4 sm:gap-5">
                    <form onSubmit={handleSubmit} method="post" className="flex flex-col gap-4">
                        {errorMessage && (
                            <div
                                role="alert"
                                className="flex items-center gap-2.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700 shadow-xs"
                            >
                                <svg
                                    className="h-4 w-4 shrink-0 text-red-600"
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                                <span className="font-medium">{errorMessage}</span>
                            </div>
                        )}

                        <div className="grid grid-cols-2 gap-2 rounded-xl border border-slate-200 bg-slate-50/80 p-1 shadow-xs">
                            <button
                                type="button"
                                onClick={() => setData("user_type", "fizicko_lice")}
                                className={`cursor-pointer rounded-lg py-2 text-xs sm:text-sm font-semibold transition-all duration-200 ${data.user_type === "fizicko_lice"
                                    ? "bg-blue-600 text-white shadow-xs"
                                    : "text-slate-600 hover:text-blue-700"
                                    }`}
                            >
                                Fizičko lice
                            </button>
                            <button
                                type="button"
                                onClick={() => setData("user_type", "pravno_lice")}
                                className={`cursor-pointer rounded-lg py-2 text-xs sm:text-sm font-semibold transition-all duration-200 ${data.user_type === "pravno_lice"
                                    ? "bg-blue-600 text-white shadow-xs"
                                    : "text-slate-600 hover:text-blue-700"
                                    }`}
                            >
                                Pravno lice (B2B)
                            </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="flex w-full items-center rounded-xl border border-slate-200 bg-slate-50/80 px-2.5 py-2 transition-all duration-200 focus-within:border-blue-600 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-100 shadow-xs">
                                <input
                                    id="first_name"
                                    type="text"
                                    value={data.first_name}
                                    onChange={(e) => setData("first_name", e.target.value)}
                                    placeholder="Ime"
                                    className="w-full bg-transparent text-sm text-slate-800 placeholder-slate-400 outline-none focus:outline-none border-none focus:border-none focus:ring-0 px-1"
                                />
                            </div>

                            <div className="flex w-full items-center rounded-xl border border-slate-200 bg-slate-50/80 px-2.5 py-2 transition-all duration-200 focus-within:border-blue-600 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-100 shadow-xs">
                                <input
                                    id="last_name"
                                    type="text"
                                    value={data.last_name}
                                    onChange={(e) => setData("last_name", e.target.value)}
                                    placeholder="Prezime"
                                    className="w-full bg-transparent text-sm text-slate-800 placeholder-slate-400 outline-none focus:outline-none border-none focus:border-none focus:ring-0 px-1"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="flex w-full items-center rounded-xl border border-slate-200 bg-slate-50/80 px-2.5 py-2 transition-all duration-200 focus-within:border-blue-600 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-100 shadow-xs">
                                <input
                                    id="email"
                                    type="email"
                                    value={data.email}
                                    onChange={(e) => setData("email", e.target.value)}
                                    placeholder="Unesite email adresu"
                                    className="w-full bg-transparent text-sm text-slate-800 placeholder-slate-400 outline-none focus:outline-none border-none focus:border-none focus:ring-0 px-1"
                                />
                            </div>

                            <div className="flex w-full items-center rounded-xl border border-slate-200 bg-slate-50/80 px-2.5 py-2 transition-all duration-200 focus-within:border-blue-600 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-100 shadow-xs">
                                <input
                                    id="phone"
                                    type="tel"
                                    value={data.phone}
                                    onChange={(e) => setData("phone", e.target.value)}
                                    placeholder="Broj telefona"
                                    className="w-full bg-transparent text-sm text-slate-800 placeholder-slate-400 outline-none focus:outline-none border-none focus:border-none focus:ring-0 px-1"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="flex w-full items-center rounded-xl border border-slate-200 bg-slate-50/80 px-2.5 py-2 transition-all duration-200 focus-within:border-blue-600 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-100 shadow-xs">
                                <input
                                    id="password"
                                    type="password"
                                    value={data.password}
                                    onChange={(e) => setData("password", e.target.value)}
                                    placeholder="Unesite lozinku"
                                    className="w-full bg-transparent text-sm text-slate-800 placeholder-slate-400 outline-none focus:outline-none border-none focus:border-none focus:ring-0 px-1"
                                />
                            </div>

                            <div className="flex w-full items-center rounded-xl border border-slate-200 bg-slate-50/80 px-2.5 py-2 transition-all duration-200 focus-within:border-blue-600 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-100 shadow-xs">
                                <input
                                    id="password_confirmation"
                                    type="password"
                                    value={data.password_confirmation}
                                    onChange={(e) => setData("password_confirmation", e.target.value)}
                                    placeholder="Potvrdite lozinku"
                                    className="w-full bg-transparent text-sm text-slate-800 placeholder-slate-400 outline-none focus:outline-none border-none focus:border-none focus:ring-0 px-1"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full cursor-pointer rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:bg-blue-700 active:scale-[0.99] focus:outline-none focus:ring-4 focus:ring-blue-100 disabled:opacity-60 mt-1"
                        >
                            {processing ? "Registracija u toku..." : "Registruj se"}
                        </button>
                    </form>

                    <div className="flex justify-center pt-4 border-t border-slate-100">
                        <IconButton
                            text="Već imate nalog? Prijavite se"
                            onClick={() => router.visit("/login")}
                            className="w-full justify-center bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-blue-700 border border-slate-200 hover:border-slate-300 font-semibold py-2.5 shadow-xs"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}