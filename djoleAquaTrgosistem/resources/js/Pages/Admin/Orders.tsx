import React, { useState } from "react";
import { Head, router } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";
import { Porudzbina, StatusPorudzbine } from "@/types/models";

interface Paginated<T> {
    data: T[];
    links: { url: string | null; label: string; active: boolean }[];
}

interface OrdersProps {
    orders: Paginated<Porudzbina>;
    filters: { status: string; search: string };
}

const STATUSES: { value: StatusPorudzbine; label: string }[] = [
    { value: "na_cekanju", label: "Na čekanju" },
    { value: "u_obradi", label: "U obradi" },
    { value: "poslato", label: "Poslato" },
    { value: "isporuceno", label: "Isporučeno" },
    { value: "otkazano", label: "Otkazano" },
];

export default function Orders({ orders, filters }: OrdersProps) {
    const [search, setSearch] = useState(filters.search || "");
    const [status, setStatus] = useState(filters.status || "sve");
    const [expanded, setExpanded] = useState<number | null>(null);

    const applyFilters = (nextStatus = status, nextSearch = search) => {
        router.get("/admin/porudzbine", { status: nextStatus, search: nextSearch }, { preserveState: true });
    };

    const updateStatus = (id: number, newStatus: string) => {
        router.put(`/admin/porudzbine/${id}/status`, { status: newStatus }, { preserveScroll: true });
    };

    return (
        <AdminLayout title="Porudžbine">
            <Head title="Admin porudžbine" />

            <div className="mb-4 flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4">
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        applyFilters();
                    }}
                    className="flex flex-1 min-w-[220px] gap-2"
                >
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Pretraga po ID, imenu ili emailu..."
                        className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-600"
                    />
                    <button
                        type="submit"
                        className="cursor-pointer rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                    >
                        Traži
                    </button>
                </form>

                <select
                    value={status}
                    onChange={(e) => {
                        setStatus(e.target.value);
                        applyFilters(e.target.value, search);
                    }}
                    className="rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-600"
                >
                    <option value="sve">Svi statusi</option>
                    {STATUSES.map((s) => (
                        <option key={s.value} value={s.value}>{s.label}</option>
                    ))}
                </select>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-slate-50 border-b border-slate-200 text-left text-xs uppercase text-slate-500">
                            <tr>
                                <th className="px-4 py-3">#</th>
                                <th className="px-4 py-3">Kupac</th>
                                <th className="px-4 py-3">Plaćanje</th>
                                <th className="px-4 py-3">Ukupno</th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3 text-right">Detalji</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {orders.data.map((o) => (
                                <React.Fragment key={o.id}>
                                    <tr className="hover:bg-slate-50/70">
                                        <td className="px-4 py-3 font-bold">#{o.id}</td>
                                        <td className="px-4 py-3">
                                            <div className="font-semibold text-slate-800">
                                                {o.korisnik ? `${o.korisnik.first_name} ${o.korisnik.last_name}` : "Gost"}
                                            </div>
                                            <div className="text-xs text-slate-500">{o.korisnik?.email || "—"}</div>
                                        </td>
                                        <td className="px-4 py-3 uppercase text-xs font-semibold text-slate-600">
                                            {o.payment_method}
                                        </td>
                                        <td className="px-4 py-3 font-bold text-blue-600">
                                            {Number(o.total_amount).toLocaleString("sr-RS")} RSD
                                        </td>
                                        <td className="px-4 py-3">
                                            <select
                                                value={o.status}
                                                onChange={(e) => updateStatus(o.id, e.target.value)}
                                                className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold"
                                            >
                                                {STATUSES.map((s) => (
                                                    <option key={s.value} value={s.value}>{s.label}</option>
                                                ))}
                                            </select>
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                            <button
                                                type="button"
                                                onClick={() => setExpanded(expanded === o.id ? null : o.id)}
                                                className="cursor-pointer rounded-lg border border-slate-200 px-3 py-1 text-xs font-semibold hover:bg-slate-100"
                                            >
                                                {expanded === o.id ? "Zatvori" : "Stavke"}
                                            </button>
                                        </td>
                                    </tr>
                                    {expanded === o.id && (
                                        <tr className="bg-slate-50">
                                            <td colSpan={6} className="px-4 py-3 space-y-2 text-xs">
                                                {o.adresa && (
                                                    <p className="text-slate-700">
                                                        <strong>Adresa:</strong> {o.adresa.street} {o.adresa.number}, {o.adresa.postal_code} {o.adresa.city}
                                                    </p>
                                                )}
                                                {o.faktura && (
                                                    <p className="text-slate-700">
                                                        <strong>Faktura:</strong> {o.faktura.invoice_number}
                                                    </p>
                                                )}
                                                {o.notes && (
                                                    <p className="text-slate-700">
                                                        <strong>Napomena:</strong> {o.notes}
                                                    </p>
                                                )}
                                                <div className="space-y-1 pt-1">
                                                    {(o.stavke || []).map((s) => (
                                                        <div key={s.id} className="flex justify-between rounded-lg bg-white border border-slate-200 px-3 py-1.5">
                                                            <span>
                                                                {s.proizvod?.name || "Uklonjen artikal"} ({s.quantity} {s.proizvod?.jedinica_mere?.oznaka || s.proizvod?.unit || "kom"})
                                                            </span>
                                                            <span className="font-bold">
                                                                {Number(s.total_price).toLocaleString("sr-RS")} RSD
                                                            </span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </React.Fragment>
                            ))}
                        </tbody>
                    </table>
                </div>

                {orders.links.length > 3 && (
                    <div className="flex flex-wrap gap-1 border-t border-slate-200 p-3">
                        {orders.links.map((link, i) => (
                            <button
                                key={i}
                                disabled={!link.url}
                                onClick={() => link.url && router.visit(link.url, { preserveScroll: true })}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                                className={`cursor-pointer rounded-lg px-3 py-1 text-xs font-semibold ${
                                    link.active
                                        ? "bg-blue-600 text-white"
                                        : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 disabled:opacity-40"
                                }`}
                            />
                        ))}
                    </div>
                )}
            </div>
        </AdminLayout>
    );
}
