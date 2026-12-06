import React, { useState, useEffect, useRef } from "react";
import { PageProps } from "@inertiajs/core";
import { router, usePage } from "@inertiajs/react";
import LogoText from "@/Components/logoText";
import IconButton from "@/Components/iconButtons";
import SearchBar from "@/Components/SearchBar";
import HeaderBottom from "@/Components/HeaderBottom";
import LogSingDiv from "@/Components/LogSingDiv";
import CartDiv from "./CartDiv";
import Wish from "./Wish";
import { IWishItem } from "@/Components/WishItem2";
import { Product } from "@/Pages/Products";
import { Kategorija } from "@/Components/CategoryGrid";

export interface Korisnik {
    id: number;
    email: string;
    user_type: "fizicko_lice" | "pravno_lice";
    role: "admin" | "radnik" | "kupac";
    first_name: string;
    last_name: string;
    phone: string | null;
    discount_percentage: string;
    is_approved_b2b: number;
    is_active: number;
    created_at: string;
    updated_at: string;
}

export interface ICartItem {
    id: number;
    quantity: number;
    product: Product;
}

type HeaderProps = PageProps & {
    auth: {
        user: Korisnik | null;
    };
    cart: ICartItem[];
    wish: IWishItem[];
    cate: Kategorija[];
};

export default function Header() {
    const [authOpen, setAuthOpen] = useState(false);
    const [cartOpen, setCartOpen] = useState(false);
    const [wishOpen, setWishOpen] = useState(false);
    const authWrapperRef = useRef<HTMLDivElement>(null);
    const cartWrapperRef = useRef<HTMLDivElement>(null);
    const wishWrapperRef = useRef<HTMLDivElement>(null);
    const { auth, cart, wish, cate } = usePage<HeaderProps>().props;
    console.log(cate);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            const target = e.target as Node;

            if (authWrapperRef.current && !authWrapperRef.current.contains(target)) {
                setAuthOpen(false);
            }
            if (cartWrapperRef.current && !cartWrapperRef.current.contains(target)) {
                setCartOpen(false);
            }
            if (wishWrapperRef.current && !wishWrapperRef.current.contains(target)) {
                setWishOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <header className="w-full shadow-xs">
            <div className="relative flex w-full items-center justify-between px-4 sm:px-8 lg:px-[100px] xl:px-[140px] py-3.5 border-b border-slate-200 bg-white">
                <LogoText
                    logoSrc="/images/logo vektor.svg"
                    onClick={() => router.visit("/")}
                />

                <div className="hidden lg:flex flex-1 justify-center px-4 xl:px-8">
                    <SearchBar className="w-full max-w-md xl:max-w-lg" />
                </div>

                <div className="inline-flex gap-3 sm:gap-4 items-center shrink-0">
                    <div
                        ref={wishWrapperRef}
                        className="relative inline-flex items-center shrink-0"
                    >
                        <IconButton
                            text={wish.length > 0 ? `Lista zelja (${wish.length})` : "Lista zelja"}
                            className="bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-blue-700 border border-slate-200 hover:border-slate-300 shadow-xs transition-all duration-200"
                            iconSrc="/images/icons/heart.png"
                            onClick={() => {
                                setAuthOpen(false);
                                setCartOpen(false);
                                setWishOpen((prev) => !prev);
                            }}
                        />
                        {wishOpen && (
                            <div className="absolute left-1/2 top-full z-50 mt-2.5 -translate-x-1/2">
                                <Wish wishList={wish} />
                            </div>
                        )}
                    </div>

                    {/* Wrapper vezuje LogSingDiv tačno za Account dugme */}
                    <div
                        ref={authWrapperRef}
                        className="relative inline-flex items-center shrink-0"
                    >
                        <IconButton
                            text={auth.user ? auth.user.first_name : "Account"}
                            className="bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-blue-700 border border-slate-200 hover:border-slate-300 shadow-xs transition-all duration-200"
                            iconSrc="/images/icons/user.png"
                            onClick={() => {
                                setCartOpen(false);
                                setWishOpen(false);
                                setAuthOpen((prev) => !prev);
                            }}
                        />
                        <LogSingDiv
                            isOpen={authOpen}
                            user={auth.user}
                            onClose={() => setAuthOpen(false)}
                        />
                    </div>

                    {/* Wrapper vezuje CartDiv tačno za Korpa dugme */}
                    <div
                        ref={cartWrapperRef}
                        className="relative inline-flex items-center shrink-0"
                    >
                        <IconButton
                            text={cart.length > 0 ? `Korpa (${cart.length})` : "Korpa"}
                            iconSrc="/images/icons/shopping-cart.png"
                            onClick={() => {
                                setWishOpen(false);
                                setAuthOpen(false);
                                setCartOpen((prev) => !prev);
                            }}
                            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold border border-blue-600 shadow-sm hover:shadow-md transition-all duration-200"
                            iconClassName="brightness-0 invert"
                        />
                        {cartOpen && (
                            <div className="absolute right-0 top-full z-50 mt-2.5">
                                <CartDiv CartProducts={cart} />
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <HeaderBottom
                cate={cate}
            />
        </header>
    );
}