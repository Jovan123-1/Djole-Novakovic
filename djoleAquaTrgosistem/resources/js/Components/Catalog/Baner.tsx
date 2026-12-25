import React from "react";
import { router } from "@inertiajs/react";
import IconButton from "@/Components/UI/IconButton";

interface IBanerProps {
    backgroundImage?: string;
}

export default function Baner({ backgroundImage = "/images/baner.jpg" }: IBanerProps) {
    return (
        <div
            id="baner"
            style={{ backgroundImage: `url(${backgroundImage})` }}
            className="relative flex min-h-[220px] w-full items-center overflow-hidden rounded-2xl border border-slate-200/50 bg-cover bg-center bg-no-repeat shadow-xl sm:min-h-[280px] sm:rounded-3xl lg:min-h-[340px]"
        >
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-900/60 to-slate-950/20 sm:to-transparent" />

            <div className="relative z-10 flex max-w-2xl flex-col gap-4 px-5 py-7 sm:gap-5 sm:px-10 sm:py-10 lg:px-14">
                <h1 className="text-xl font-black uppercase leading-tight tracking-wide text-white drop-shadow-lg sm:text-3xl lg:text-4xl xl:text-5xl">
                    SVE ZA RADIONICU, <br />
                    GRADILIŠTE I DOM
                </h1>

                <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5">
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
