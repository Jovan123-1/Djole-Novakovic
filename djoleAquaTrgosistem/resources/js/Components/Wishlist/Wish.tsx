import React from "react";
import IconButton from "@/Components/UI/IconButton";
import WishItem2 from "./WishItem2";
import { IWishItem } from "@/types/models";

interface WishProps {
    wishList: IWishItem[];
}

export default ({ wishList }: WishProps) => {
    return (
        <div className="flex w-full sm:w-96 flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-xl ring-1 ring-slate-900/5">
            <div className="flex max-h-[60vh] sm:h-72 flex-col gap-2.5 overflow-y-auto pr-1.5 [scrollbar-color:#cbd5e1_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-track]:bg-slate-100/80 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-slate-300 hover:[&::-webkit-scrollbar-thumb]:bg-blue-500">
                {wishList.length === 0 ? (
                    <div className="flex h-full items-center justify-center py-8 sm:py-0">
                        <p className="text-center text-xs font-medium text-slate-400">
                            Lista želja je trenutno prazna
                        </p>
                    </div>
                ) : (
                    wishList.map((item: IWishItem) => (
                        <WishItem2
                            key={item.id}
                            wishItem={item}
                        />
                    ))
                )}
            </div>
            <div className="flex items-center gap-2 border-t border-slate-100 pt-2.5">
                <IconButton
                    text="Otvori listu želja"
                    className="flex-1 justify-center border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:border-slate-300 hover:bg-slate-100 hover:text-blue-700 active:scale-95"
                />
            </div>
        </div>
    );
};
