import React from "react";
import { router } from "@inertiajs/react";

interface ILogoText {
    logoSrc: string;
    onClick?: () => void;
    className?: string;
}

const backHome = (): void => {
    router.visit("/");
};

export default function LogoText({ logoSrc, onClick, className = "" }: ILogoText) {
    return (
        <button
            type="button"
            onClick={backHome}
            className={`inline-flex items-center gap-3.5 select-none shrink-0 cursor-pointer group text-left ${className}`}
        >
            <img
                className="h-[60px] w-[60px] sm:h-[68px] sm:w-[68px] object-contain transition-transform duration-200 group-hover:scale-105"
                src={logoSrc}
                alt="Aqua Trgosistem Logo"
            />

            <div className="flex flex-col items-end leading-none">
                <span className="text-[26px] sm:text-[34px] font-black tracking-tight text-slate-800 group-hover:text-blue-700 transition-colors duration-200 ease-in">
                    AQUA TRGOSISTEM
                </span>
                <span className="text-[12px] sm:text-[13px] font-extrabold tracking-[0.25em] uppercase text-blue-600 mt-1">
                    GVOŽĐARA
                </span>
            </div>
        </button>
    );
}
