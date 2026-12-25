import React, { FormEventHandler } from 'react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import LogoText from '@/Components/UI/LogoText';

export default function VerifyEmail({ status }: { status?: string }) {
    const { auth } = usePage().props as any;
    const email: string = auth?.user?.email || '';

    const { post, processing } = useForm({});

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('verification.send'));
    };

    const getWebmailUrl = (userEmail: string): string => {
        const domain = userEmail.split('@')[1]?.toLowerCase() || '';
        if (domain.includes('gmail')) return 'https://mail.google.com';
        if (domain.includes('yahoo')) return 'https://mail.yahoo.com';
        if (domain.includes('outlook') || domain.includes('hotmail') || domain.includes('live')) {
            return 'https://outlook.live.com';
        }
        return `https://${domain}`;
    };

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50/80 px-3 py-6 text-slate-800 antialiased sm:px-4 sm:py-10">
            <Head title="Potvrda email adrese" />

            <div className="mb-5 sm:mb-6 max-w-full">
                <Link href="/">
                    <LogoText logoSrc="/images/logo vektor.svg" />
                </Link>
            </div>

            <div className="w-full max-w-md rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xl shadow-slate-200/50 sm:p-8">
                <h1 className="text-xl font-extrabold text-slate-900">
                    Potvrdite vašu email adresu
                </h1>

                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                    Poslali smo verifikacioni link na{' '}
                    <span className="font-semibold text-slate-700">{email}</span>.
                    Kliknite na link u poruci kako biste nastavili sa unosom podataka o firmi.
                </p>

                {status === 'verification-link-sent' && (
                    <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
                        Novi verifikacioni link je poslat na vašu email adresu.
                    </div>
                )}

                <div className="mt-6 flex flex-col gap-3">
                    {email && (
                        <a
                            href={getWebmailUrl(email)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex w-full items-center justify-center rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:bg-blue-700"
                        >
                            Otvori email sanduče ↗
                        </a>
                    )}

                    <form onSubmit={submit}>
                        <button
                            type="submit"
                            disabled={processing}
                            className="flex w-full cursor-pointer items-center justify-center rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-700 transition-all duration-200 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {processing ? 'Slanje u toku...' : 'Pošalji verifikacioni email ponovo'}
                        </button>
                    </form>

                    <Link
                        href={route('logout')}
                        method="post"
                        as="button"
                        className="mt-1 text-center text-xs font-semibold text-slate-500 transition-colors hover:text-red-600"
                    >
                        Odjavi se
                    </Link>
                </div>
            </div>
        </div>
    );
}