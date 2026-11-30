import { router } from "@inertiajs/react";
import IconButton from "./iconButtons";
import { Korisnik } from "@/Layouts/header";

interface LogSingDivProps {
    isOpen?: boolean;
    user?: Korisnik | null;
    onClose?: () => void;
    className?: string;
}

export default function LogSingDiv({ isOpen = true, className = "", onClose, user = null }: LogSingDivProps) {
    if (!isOpen) return null;

    const onClickLogin = () => {
        router.visit("/login");
    };

    const onClickRegister = () => {
        router.visit("/register");
    };

    const onClickLogout = () => {
        router.post(
            "/logout",
            {},
            {
                onFinish: () => onClose?.(),
            }
        );
    };

    return (
        <div
            className={`
                absolute left-1/2 top-full z-50 mt-2.5 -translate-x-1/2
                w-52 sm:w-auto min-w-[210px]
                rounded-xl border border-slate-200 bg-white p-2
                shadow-lg ring-1 ring-slate-900/5
                flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2
                ${className}
            `}
        >
            {user ? (
                <>
                    <div className="px-2.5 py-1.5 border-b border-slate-100 text-left">
                        <p className="text-xs sm:text-sm font-semibold text-slate-800 whitespace-nowrap">
                            {user.first_name} {user.last_name}
                        </p>
                        <p className="text-[11px] text-slate-500 truncate">
                            {user.email}
                        </p>
                    </div>
                    <IconButton
                        text="Settings"
                        iconSrc="/images/icons/setting.png"
                        className="w-full sm:w-auto justify-center text-center whitespace-nowrap bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-blue-700 border border-slate-200 hover:border-slate-300 text-xs sm:text-sm px-3.5 py-2 rounded-lg transition-all duration-200"
                    />
                    <IconButton
                        text="Log out"
                        iconSrc="/images/icons/enter.png"
                        onClick={onClickLogout}
                        className="w-full justify-center text-center whitespace-nowrap bg-red-50 hover:bg-red-100 text-red-600 hover:text-red-700 border border-red-200 hover:border-red-300 text-xs sm:text-sm px-3.5 py-2 rounded-lg transition-all duration-200"
                    />
                </>
            ) : (
                <>
                    <IconButton
                        text="Log in"
                        iconSrc="/images/icons/enter.png"
                        onClick={onClickLogin}
                        className="w-full sm:w-auto justify-center text-center whitespace-nowrap bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-blue-700 border border-slate-200 hover:border-slate-300 text-xs sm:text-sm px-3.5 py-2 rounded-lg transition-all duration-200"
                    />
                    <IconButton
                        text="Register in"
                        iconSrc="/images/icons/add-user.png"
                        onClick={onClickRegister}
                        className="w-full sm:w-auto justify-center text-center whitespace-nowrap bg-blue-600 hover:bg-blue-700 text-white font-semibold border border-blue-600 text-xs sm:text-sm px-3.5 py-2 rounded-lg shadow-xs transition-all duration-200"
                        iconClassName="brightness-0 invert"
                    />
                </>
            )}
        </div>
    );
}