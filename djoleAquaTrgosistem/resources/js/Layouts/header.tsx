import React from "react";
import LogoText from "@/Components/logoText";
import IconButton from "@/Components/iconButtons";
import SearchBar from "@/Components/SearchBar";
import HeaderBottom from "@/Components/HeaderBottom";

import { router } from "@inertiajs/react";

export default function Header() {
    return (
        <header className="w-full shadow-xs">
            <div className="relative flex w-full items-center justify-between px-4 sm:px-8 lg:px-[100px] xl:px-[140px] py-3.5 border-b border-slate-200 bg-white">
                <LogoText
                    logoSrc="/images/logo vektor.svg"
                    onClick={() => alert('Kliknuto!')}
                />

                <div className="hidden lg:flex flex-1 justify-center px-4 xl:px-8">
                    <SearchBar className="w-full max-w-md xl:max-w-lg" />
                </div>

                <div className="inline-flex gap-3 sm:gap-4 items-center shrink-0">
                    <IconButton
                        text="Lista zelja"
                        className="bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-blue-700 border border-slate-200 hover:border-slate-300 shadow-xs transition-all duration-200"
                        iconSrc="/images/icons/heart.png"
                        onClick={() => alert('Kliknuto!')}
                    />
                    <IconButton
                        text="Account"
                        className="bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-blue-700 border border-slate-200 hover:border-slate-300 shadow-xs transition-all duration-200"
                        iconSrc="/images/icons/user.png"
                        onClick={() => alert('Kliknuto!')}
                    />
                    <IconButton
                        text="Korpa"
                        iconSrc="/images/icons/shopping-cart.png"
                        onClick={() => alert('Kliknuto!')}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold border border-blue-600 shadow-sm hover:shadow-md transition-all duration-200"
                        iconClassName="brightness-0 invert"
                    />
                </div>
            </div>

            <HeaderBottom />
        </header>
    );
}
