import React, { FormEventHandler } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import LogoText from '@/Components/UI/LogoText';

export default function ForgotPassword({ status }: { status?: string }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('password.email'));
    };

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50/80 px-3 py-6 text-slate-800 antialiased sm:px-4 sm:py-10">
            <Head title="Zaboravljena lozinka" />

            <div className="mb-5 sm:mb-6 max-w-full">
                <Link href="/">
                    <LogoText logoSrc="/images/logo vektor.svg" />
                </Link>
            </div>

            <div className="w-full max-w-md rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xl shadow-slate-200/50 sm:p-8">
                <div className="mb-5">
                    <h1 className="text-xl font-extrabold text-slate-900">
                        Zaboravili ste lozinku?
                    </h1>
                    <p className="mt-2 text-sm leading-relaxed text-slate-500">
                        Unesite email adresu povezanu sa vašim nalogom i poslaćemo vam
                        link putem kog možete postaviti novu lozinku.
                    </p>
                </div>

                {status && (
                    <div className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
                        {status}
                    </div>
                )}

                <form onSubmit={submit} className="flex flex-col gap-4">
                    <div>
                        <label
                            htmlFor="email"
                            className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600"
                        >
                            Email adresa
                        </label>
                        <input
                            id="email"
                            type="email"
                            name="email"
                            value={data.email}
                            autoFocus
                            placeholder="vas.email@primer.com"
                            onChange={(e) => setData('email', e.target.value)}
                            className="w-full rounded-xl border border-slate-300 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 transition-colors focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                        />
                        {errors.email && (
                            <p className="mt-1.5 text-xs font-medium text-red-600">
                                {errors.email}
                            </p>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={processing}
                        className="mt-1 flex w-full cursor-pointer items-center justify-center rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {processing ? 'Slanje linka...' : 'Pošalji link za resetovanje'}
                    </button>
                </form>

                <div className="mt-6 border-t border-slate-100 pt-4 text-center">
                    <Link
                        href="/login"
                        className="text-xs font-semibold text-slate-500 transition-colors hover:text-blue-600"
                    >
                        ← Nazad na prijavu
                    </Link>
                </div>
            </div>
        </div>
    );
}