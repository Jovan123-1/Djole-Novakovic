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
            onClick={onClick ?? backHome}
            className={`inline-flex items-center gap-2 sm:gap-3 select-none shrink-0 cursor-pointer group text-left ${className}`}
        >
            <img
                className="h-8 w-8 sm:h-12 sm:w-12 xl:h-[64px] xl:w-[64px] object-contain transition-transform duration-200 group-hover:scale-105"
                src={logoSrc}
                alt="Aqua Trgosistem Logo"
            />

            <div className="flex flex-col items-end leading-none">
                <span className="text-[13px] sm:text-xl lg:text-2xl xl:text-[30px] font-black tracking-tight text-slate-800 group-hover:text-blue-700 transition-colors duration-200 ease-in">
                    AQUA TRGOSISTEM
                </span>
                <span className="text-[8px] sm:text-[11px] xl:text-[13px] font-extrabold tracking-[0.16em] sm:tracking-[0.25em] uppercase text-blue-600 mt-0.5 sm:mt-1">
                    GVOŽĐARA
                </span>
            </div>
        </button>
    );
}
