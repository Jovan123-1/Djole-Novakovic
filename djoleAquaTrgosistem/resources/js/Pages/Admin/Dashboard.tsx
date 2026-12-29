import React from "react";
import { Head, Link } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";
import { Porudzbina, Product } from "@/types/models";

interface DashboardProps {
    stats: {
        ukupnoProizvoda: number;
        aktivniProizvodi: number;
        ispodMinZalihe: number;
        ukupnoPorudzbina: number;
        naCekanju: number;
        cekaB2b: number;
        ukupanPrihod: number;
        ukupnoKorisnika: number;
    };
    recentOrders: Porudzbina[];
    lowStock: Product[];
}

const STATUS_BADGE: Record<string, string> = {
    na_cekanju: "bg-amber-100 text-amber-800",
    u_obradi: "bg-blue-100 text-blue-800",
    poslato: "bg-indigo-100 text-indigo-800",
    isporuceno: "bg-emerald-100 text-emerald-800",
    otkazano: "bg-red-100 text-red-700",
};

export default function Dashboard({ stats, recentOrders, lowStock }: DashboardProps) {
    const cards = [
        { label: "Ukupan prihod", value: `${stats.ukupanPrihod.toLocaleString("sr-RS")} RSD`, color: "text-blue-600", border: "border-l-blue-600" },
        { label: "Porudžbine na čekanju", value: `${stats.naCekanju} / ${stats.ukupnoPorudzbina}`, color: "text-amber-600", border: "border-l-amber-500" },
        { label: "Ispod min. zalihe", value: stats.ispodMinZalihe, color: "text-red-600", border: "border-l-red-500" },
        { label: "B2B zahtevi na čekanju", value: stats.cekaB2b, color: "text-indigo-600", border: "border-l-indigo-500" },
        { label: "Aktivni proizvodi", value: `${stats.aktivniProizvodi} / ${stats.ukupnoProizvoda}`, color: "text-emerald-600", border: "border-l-emerald-500" },
        { label: "Registrovani kupci", value: stats.ukupnoKorisnika, color: "text-slate-900", border: "border-l-slate-700" },
    ];

    return (
        <AdminLayout title="Pregled">
            <Head title="Admin pregled" />

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 mb-6">
                {cards.map((c) => (
                    <div
                        key={c.label}
                        className={`rounded-2xl border border-slate-200/90 border-l-4 ${c.border} bg-white p-5 shadow-sm transition-shadow hover:shadow-md`}
                    >
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{c.label}</p>
                        <p className={`mt-2 text-2xl font-extrabold tracking-tight ${c.color}`}>{c.value}</p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-base font-bold text-slate-900">Poslednje porudžbine</h2>
                        <Link href="/admin/porudzbine" className="text-xs font-semibold text-blue-600 hover:underline">
                            Sve porudžbine →
                        </Link>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-slate-200 text-left text-xs uppercase text-slate-500">
                                    <th className="py-2 pr-3">#</th>
                                    <th className="py-2 pr-3">Kupac</th>
                                    <th className="py-2 pr-3">Status</th>
                                    <th className="py-2 text-right">Iznos</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {recentOrders.map((o) => (
                                    <tr key={o.id}>
                                        <td className="py-2.5 pr-3 font-bold">#{o.id}</td>
                                        <td className="py-2.5 pr-3">
                                            {o.korisnik ? `${o.korisnik.first_name} ${o.korisnik.last_name}` : "Gost"}
                                        </td>
                                        <td className="py-2.5 pr-3">
                                            <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${STATUS_BADGE[o.status] || "bg-slate-100"}`}>
                                                {o.status}
                                            </span>
                                        </td>
                                        <td className="py-2.5 text-right font-semibold text-blue-600">
                                            {Number(o.total_amount).toLocaleString("sr-RS")} RSD
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-base font-bold text-slate-900">Ispod minimalne zalihe</h2>
                        <Link href="/admin/proizvodi?stock=low" className="text-xs font-semibold text-red-600 hover:underline">
                            Prikaži sve →
                        </Link>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-slate-200 text-left text-xs uppercase text-slate-500">
                                    <th className="py-2 pr-3">Šifra</th>
                                    <th className="py-2 pr-3">Naziv</th>
                                    <th className="py-2 pr-3 text-right">Stanje</th>
                                    <th className="py-2 text-right">Min</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {lowStock.length === 0 ? (
                                    <tr>
                                        <td colSpan={4} className="py-6 text-center text-slate-400">
                                            Svi artikli su iznad minimalne zalihe.
                                        </td>
                                    </tr>
                                ) : (
                                    lowStock.map((p) => (
                                        <tr key={p.id}>
                                            <td className="py-2.5 pr-3 text-xs font-mono text-slate-500">{p.sku}</td>
                                            <td className="py-2.5 pr-3 font-medium truncate max-w-[200px]">{p.name}</td>
                                            <td className="py-2.5 pr-3 text-right font-bold text-red-600">{p.stock_quantity}</td>
                                            <td className="py-2.5 text-right text-slate-500">{p.min_zaliha}</td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
