import React from "react";
import { usePage } from "@inertiajs/react";
import { PageProps } from "@inertiajs/core";
import { Kategorija } from "./CategoryGrid";
import AllOptionsItem from "./AllOptionsItem";

type AllOptionsProps = PageProps & {
    cate?: Kategorija[];
    subcate?: Kategorija[];
};

interface HeaderAllOptionsProps {
    onClose?: () => void;
}

export default function HeaderAllOptions({ onClose }: HeaderAllOptionsProps) {
    const { cate = [], subcate = [] } = usePage<AllOptionsProps>().props;

    return (
        <div className="flex w-full sm:w-80 flex-col rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-2xl ring-1 ring-slate-900/5">
            <div className="mb-1.5 border-b border-slate-100 px-3 pb-2 pt-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Sve kategorije
            </div>

            <div className="flex max-h-[70vh] flex-col gap-1 overflow-y-auto pr-1 [scrollbar-color:#cbd5e1_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-track]:bg-slate-100/80 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-slate-300 hover:[&::-webkit-scrollbar-thumb]:bg-blue-500">
                {cate.length === 0 ? (
                    <p className="py-6 text-center text-xs font-medium text-slate-400">
                        Nema dostupnih kategorija
                    </p>
                ) : (
                    cate.map((c: Kategorija) => (
                        <AllOptionsItem
                            key={c.id}
                            category={c}
                            subcategory={subcate.filter((s: Kategorija) => s.parent_id === c.id)}
                            onCloseMenu={onClose}
                        />
                    ))
                )}
            </div>
        </div>
    );
}