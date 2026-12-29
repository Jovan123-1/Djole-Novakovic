import React, { useState } from "react";
import { router } from "@inertiajs/react";
import { ProductFiltersProps, ActiveFilters } from "@/types/models";

export default function ProductFilters({
    slug,
    isb2b,
    options,
    initialFilters,
}: ProductFiltersProps) {
    const [proizvodjac, setProizvodjac] = useState<string[]>(
        initialFilters.proizvodjac ?? []
    );
    const [cenaOd, setCenaOd] = useState<string>(initialFilters.cena_od ?? "");
    const [cenaDo, setCenaDo] = useState<string>(initialFilters.cena_do ?? "");
    const [naStanju, setNaStanju] = useState<boolean>(
        Boolean(initialFilters.na_stanju)
    );

    const applyFilters = (overrides: Partial<ActiveFilters> = {}) => {
        const payload: Record<string, any> = {
            proizvodjac,
            cena_od: cenaOd || undefined,
            cena_do: cenaDo || undefined,
            na_stanju: naStanju ? 1 : undefined,
            sort: initialFilters.sort,
            q: initialFilters.q,
            ...overrides,
        };

        router.get(route(isb2b ? "b2b.products.byCategory" : "products.byCategory", slug), payload, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    };

    const toggleProizvodjac = (id: string) => {
        const next = proizvodjac.includes(id)
            ? proizvodjac.filter((x) => x !== id)
            : [...proizvodjac, id];
        setProizvodjac(next);
        applyFilters({ proizvodjac: next });
    };

    const resetAll = () => {
        setProizvodjac([]);
        setCenaOd("");
        setCenaDo("");
        setNaStanju(false);
        router.get(
            route("products.byCategory", slug),
            {},
            { preserveState: true, replace: true }
        );
    };

    return (
        <aside className="w-full rounded-2xl border border-slate-200 bg-white p-4 space-y-5 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="text-sm font-bold text-slate-900">Filteri</h3>
                <button
                    type="button"
                    onClick={resetAll}
                    className="cursor-pointer text-xs font-semibold text-blue-600 hover:text-blue-700"
                >
                    Poništi sve
                </button>
            </div>

            <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                    Cena (RSD)
                </p>
                <div className="flex items-center gap-2">
                    <input
                        type="number"
                        min={0}
                        value={cenaOd}
                        onChange={(e) => setCenaOd(e.target.value)}
                        placeholder={String(Math.floor(options.minCena))}
                        className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                    />
                    <span className="text-slate-400">-</span>
                    <input
                        type="number"
                        min={0}
                        value={cenaDo}
                        onChange={(e) => setCenaDo(e.target.value)}
                        placeholder={String(Math.ceil(options.maxCena))}
                        className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                    />
                </div>
                <button
                    type="button"
                    onClick={() => applyFilters()}
                    className="w-full cursor-pointer rounded-lg bg-slate-900 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 transition"
                >
                    Primeni cenu
                </button>
            </div>

            <label className="flex items-center gap-2 cursor-pointer text-sm text-slate-700">
                <input
                    type="checkbox"
                    checked={naStanju}
                    onChange={(e) => {
                        const val = e.target.checked;
                        setNaStanju(val);
                        applyFilters({ na_stanju: val ? 1 : undefined });
                    }}
                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-600"
                />
                <span>Samo na stanju</span>
            </label>

            {options.proizvodjaci.length > 0 && (
                <div className="space-y-2 border-t border-slate-100 pt-4">
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                        Proizvođač
                    </p>
                    <div className="space-y-1.5 max-h-44 overflow-y-auto pr-1">
                        {options.proizvodjaci.map((p) => {
                            const id = String(p.id);
                            return (
                                <label
                                    key={p.id}
                                    className="flex items-center gap-2 cursor-pointer text-sm text-slate-700"
                                >
                                    <input
                                        type="checkbox"
                                        checked={proizvodjac.includes(id)}
                                        onChange={() => toggleProizvodjac(id)}
                                        className="rounded border-slate-300 text-blue-600 focus:ring-blue-600"
                                    />
                                    <span>{p.naziv ?? (p as any).name}</span>
                                </label>
                            );
                        })}
                    </div>
                </div>
            )}
        </aside>
    );
}