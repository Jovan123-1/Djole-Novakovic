import React from "react";
import { Head, useForm, Link } from "@inertiajs/react";

export default function AdminLogin() {
    const { data, setData, post, processing, errors } = useForm({
        email: "",
        password: "",
        remember: false,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post("/admin/login");
    };

    const errorMessage = errors.email || errors.password;

    return (
        <div className="min-h-screen w-full bg-slate-900 flex flex-col items-center justify-center p-4">
            <Head title="Admin prijava" />

            <div className="w-full max-w-md rounded-2xl border border-slate-700/80 bg-white p-6 sm:p-8 shadow-2xl">
                <div className="flex flex-col items-center mb-6 pb-5 border-b border-slate-100">
                    <div className="flex items-center gap-3">
                        <img
                            src="/images/logo vektor.svg"
                            alt="Aqua Trgosistem"
                            className="h-12 w-12 object-contain"
                        />
                        <div className="leading-none">
                            <span className="block text-xl font-black tracking-tight text-slate-900">
                                AQUA TRGOSISTEM
                            </span>
                            <span className="mt-1 block text-[11px] font-extrabold uppercase tracking-[0.22em] text-blue-600">
                                GVOŽĐARA
                            </span>
                        </div>
                    </div>
                    <span className="mt-4 rounded-full bg-slate-900 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                        Admin / Radnik Panel
                    </span>
                </div>

                {errorMessage && (
                    <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-700">
                        {errorMessage}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wide text-slate-600 mb-1.5">
                            Email adresa
                        </label>
                        <input
                            id="email"
                            type="email"
                            value={data.email}
                            onChange={(e) => setData("email", e.target.value)}
                            autoFocus
                            placeholder="admin@gvozdjara.rs"
                            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100"
                        />
                    </div>

                    <div>
                        <label htmlFor="password" className="block text-xs font-bold uppercase tracking-wide text-slate-600 mb-1.5">
                            Lozinka
                        </label>
                        <input
                            id="password"
                            type="password"
                            value={data.password}
                            onChange={(e) => setData("password", e.target.value)}
                            placeholder="••••••••"
                            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100"
                        />
                    </div>

                    <label className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
                        <input
                            type="checkbox"
                            checked={data.remember}
                            onChange={(e) => setData("remember", e.target.checked)}
                            className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                        />
                        Zapamti prijavu
                    </label>

                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full cursor-pointer rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-blue-700 disabled:opacity-60 transition-colors"
                    >
                        {processing ? "Prijava..." : "Prijavi se u panel"}
                    </button>
                </form>

                <div className="mt-5 pt-4 border-t border-slate-100 text-center">
                    <Link href="/" className="text-xs font-semibold text-slate-500 hover:text-blue-600">
                        ← Nazad na prodavnicu
                    </Link>
                </div>
            </div>
        </div>
    );
}
