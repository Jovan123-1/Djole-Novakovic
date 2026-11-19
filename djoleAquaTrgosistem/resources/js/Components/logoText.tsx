import React from "react";

interface ILogoText {
    logoSrc: string;
    logoHref: string;
    onClick?: () => void;
    className?: string;
}

export default function LogoText({ logoSrc, logoHref, onClick, className = "" }: ILogoText) {
    return (
        <a
            href={logoHref}
            onClick={onClick}
            className={`inline-flex items-center gap-4 select-none shrink-0 cursor-pointer group ${className}`}
        >
            <img
                className="h-[70px] w-[70px] object-contain"
                src={logoSrc}
                alt="Aqua Trgosistem Logo"
            />

            <div className="flex flex-col items-end leading-none">
                <span className="text-[30px] sm:text-[38px] font-extrabold tracking-tight text-slate-800 group-hover:text-blue-700 transition-colors duration-200 ease-in">
                    AQUA TRGOSISTEM
                </span>
                <span className="text-[15px] font-bold tracking-widest uppercase text-slate-700 mt-1.5">
                    GVOŽĐARA
                </span>
            </div>
        </a>
    );
}