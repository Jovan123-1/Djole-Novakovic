import React from "react";
import Header, { Korisnik } from "@/Layouts/Header";
import Footer from "@/Layouts/Footer";
import { PageProps } from "@/types";
import { ICartItem } from "@/Layouts/Header";
import { usePage } from "@inertiajs/react";
import CartGrid from "@/Components/Cart/CartPageGrid";
import { AdresaKorisnika } from "@/types/models";
type CartPageProps = PageProps & {
    cart: ICartItem[];
    auth: {
        user: Korisnik | null
    }
    adresa: AdresaKorisnika[]
}

export default () => {
    const { cart, adresa, auth } = usePage<CartPageProps>().props
    console.log(adresa);

    return (
        <div className="flex min-h-screen flex-col bg-slate-50/70 text-slate-800 antialiased">
            <Header></Header>
            <CartGrid
                adrese={adresa}
                cartList={cart}
                auth={auth}
            ></CartGrid>
            <Footer></Footer>
        </div>
    )
}