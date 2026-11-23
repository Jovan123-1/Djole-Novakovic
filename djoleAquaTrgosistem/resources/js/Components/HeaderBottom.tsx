import React from "react";
import IconButton from "./iconButtons";

interface IHeaderBottomProps { }

export default function HeaderBottom({ }: IHeaderBottomProps) {
    return (
        <div className="flex w-full items-center bg-slate-800 border-b border-slate-700 px-4 sm:px-8 lg:px-[100px] xl:px-[140px] py-2 shadow-xs">
            <IconButton
                text="SVE OPCIJE"
                iconSrc="/images/icons/menus.png"
                className="rounded-lg border-none bg-blue-600 px-3.5 py-2 text-white font-semibold transition-all duration-200 hover:bg-blue-500 shadow-sm active:scale-95"
                iconClassName="brightness-0 invert"
            />
        </div>
    );
}
