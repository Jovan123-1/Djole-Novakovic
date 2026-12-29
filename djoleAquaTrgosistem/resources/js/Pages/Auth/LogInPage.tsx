import React from "react";
import { PageProps } from "@inertiajs/core";
import IconButton from "@/Components/UI/IconButton";
import { useForm, router } from "@inertiajs/react";
import { usePage } from "@inertiajs/react";

type LoginPageProps = PageProps & {
    errors?: {
        email?: string;
        password?: string;
    };
};


export default function Login() {

    const { props } = usePage<LoginPageProps>();
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/login');
    };

    const visitClick = () => {
        router.visit('/register');
    };

    const errorMessage =
        errors.email ||
        errors.password ||
        props.errors?.email ||
        props.errors?.password ||
        Object.values(errors)[0] ||
        Object.values(props.errors ?? {})[0];

    return (
        <div className="min-h-screen w-full bg-slate-100 bg-repeat bg-[length:120px_auto] flex items-center justify-center p-3 sm:p-6 md:p-8">
            <div className="w-full max-w-5xl md:min-h-[520px] rounded-2xl bg-white shadow-xl border border-slate-200 overflow-hidden flex flex-col md:flex-row">
                <div className="w-full md:w-1/2 bg-white flex items-center justify-center p-6 sm:p-10 md:p-14 border-b md:border-b-0 md:border-r border-slate-100">
                    <img
                        src="/images/logo vektor.svg"
                        alt="Logo Aqua Trgosistem"
                        className="w-28 h-28 sm:w-40 sm:h-40 md:w-52 md:h-52 object-contain"
                    />
                </div>
                <div className="w-full md:w-1/2 bg-white p-5 sm:p-8 md:p-10 lg:p-14 flex flex-col justify-center gap-4 sm:gap-5">
                    <form onSubmit={handleSubmit} method="post" className="flex flex-col gap-4">
                        {Boolean(errorMessage) !== null && (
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

                        <div className="flex flex-col gap-1.5">
                            <div className="flex w-full items-center rounded-xl border border-slate-200 bg-slate-50/80 px-2.5 py-2 transition-all duration-200 focus-within:border-blue-600 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-100 shadow-xs">
                                <input
                                    id="email"
                                    type="email"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    placeholder="Unesite email adresu"
                                    className="w-full bg-transparent text-sm text-slate-800 placeholder-slate-400 outline-none focus:outline-none border-none focus:border-none focus:ring-0 px-1"
                                />
                            </div>
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <div className="flex w-full items-center rounded-xl border border-slate-200 bg-slate-50/80 px-2.5 py-2 transition-all duration-200 focus-within:border-blue-600 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-100 shadow-xs">
                                <input
                                    id="password"
                                    type="password"
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                    placeholder="Unesite lozinku"
                                    className="w-full bg-transparent text-sm text-slate-800 placeholder-slate-400 outline-none focus:outline-none border-none focus:border-none focus:ring-0 px-1"
                                />
                            </div>
                        </div>
                        <div className="flex justify-end">
                            <IconButton
                                text="Zaboravili ste lozinku"
                                onClick={() => router.visit('/forgot-password')}
                                className="text-slate-500 hover:text-blue-600 hover:bg-slate-50 px-2 py-1"
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full cursor-pointer rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:bg-blue-700 active:scale-[0.99] focus:outline-none focus:ring-4 focus:ring-blue-100 disabled:opacity-60"
                        >
                            Prijavi se
                        </button>
                    </form>
                    <div className="flex justify-center pt-4 border-t border-slate-100">
                        <IconButton
                            text="Registruj se"
                            className="w-full justify-center bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-blue-700 border border-slate-200 hover:border-slate-300 font-semibold py-2.5 shadow-xs"
                            onClick={visitClick}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}