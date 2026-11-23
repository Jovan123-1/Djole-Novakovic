import React from "react";
import { router } from "@inertiajs/react";
import IconButton from "./iconButtons";

interface IBanerProps {
    backgroundImage?: string;
}

export default function Baner({ backgroundImage = "/images/baner.jpg" }: IBanerProps) {
    return (
        <div
            id="baner"
            style={{ backgroundImage: `url(${backgroundImage})` }}
            className="relative w-full min-h-[260px] sm:min-h-[280px] flex items-center overflow-hidden rounded-3xl bg-cover bg-center bg-no-repeat shadow-xl border border-slate-200/50"
        >
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-900/55 to-transparent" />

            <div className="relative z-10 flex flex-col gap-5 px-8 py-6 md:px-12 lg:px-16 max-w-2xl scale-150 ml-24" >
                <h1 className="text-2xl font-black uppercase leading-tight tracking-wide text-white drop-shadow-lg sm:text-3xl lg:text-4xl">
                    SVE ZA RADIONICU, <br />
                    GRADILIŠTE I DOM
                </h1>

                <div className="flex flex-wrap items-center gap-3.5">
                    <IconButton
                        text="Istraži katalog"
                        iconSrc="/images/icons/category.png"
                        // onClick={() => router.visit("/proizvodi")}
                        className="bg-amber-500 text-slate-950 font-bold hover:bg-amber-400 hover:shadow-lg active:scale-95 transition-all shadow-md"
                    />
                    <IconButton
                        text="Alati i mašine"
                        iconSrc="/images/icons/drill.png"
                        // onClick={() => router.visit("/kategorija/alati")}
                        className="border border-white/35 bg-white/15 text-white backdrop-blur-md hover:bg-white/25 hover:shadow-lg active:scale-95 transition-all shadow-md font-semibold"
                        iconClassName="brightness-0 invert"
                    />
                </div>
            </div>
        </div>
    );
}
