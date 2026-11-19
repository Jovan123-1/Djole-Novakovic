import React from "react";
import LogoText from "@/Components/logoText";
import IconButton from "@/Components/iconButtons";
import SearchBar from "@/Components/SearchBar";

export default function Header() {
    return (
        <header className="flex w-full items-center justify-between px-10 py-4 border-b border-gray-200 bg-white">
            <LogoText
                logoSrc="/images/logo vektor.svg"
                logoHref="/"
                onClick={() => alert('Kliknuto!')}
            />

            <SearchBar className="hidden lg:flex lg:w-96 xl:w-[480px] lg:absolute lg:left-1/2 lg:-translate-x-1/2" />

            <div className="inline-flex gap-5 items-center">
                <IconButton
                    text="Lista zelja"
                    iconSrc="/images/icons/heart.png"
                    onClick={() => alert('Kliknuto!')}
                />
                <IconButton
                    text="Account"
                    iconSrc="/images/icons/user.png"
                    onClick={() => alert('Kliknuto!')}
                />
                <IconButton
                    text="Korpa"
                    iconSrc="/images/icons/shopping-cart.png"
                    onClick={() => alert('Kliknuto!')}
                />
            </div>
        </header>
    )
}