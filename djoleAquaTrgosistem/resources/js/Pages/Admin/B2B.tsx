import React, { useState } from "react";
import { Head, router } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";
import { Korisnik } from "@/types/models";

interface B2BProps {
    companies: Korisnik[];
}

export default function B2B({ companies }: B2BProps) {
    const [discounts, setDiscounts] = useState<Record<number, string>>(() =>
        Object.fromEntries(companies.map((c) => [c.id, String(c.discount_percentage ?? 0)]))
    );

    const saveCompany = (company: Korisnik, approved: boolean) => {
        router.put(
            `/admin/b2b/${company.id}`,
            {
                is_approved_b2b: approved,
                discount_percentage: Number(discounts[company.id] ?? 0),
            },
            { preserveScroll: true }
        );
    };

    return (
        <AdminLayout title="B2B Firme">
            <Head title="Admin B2B firme" />

            <div className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-slate-50 border-b border-slate-200 text-left text-xs uppercase text-slate-500">
                            <tr>
                                <th className="px-4 py-3">Firma</th>
                                <th className="px-4 py-3">PIB / MB</th>
                                <th className="px-4 py-3">Kontakt</th>
                                <th className="px-4 py-3">Rabat (%)</th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3 text-right">Akcije</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {companies.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-4 py-8 text-center text-slate-400">
                                        Nema registrovanih pravnih lica.
                                    </td>
                                </tr>
                            ) : (
                                companies.map((c) => {
                                    const f = c.podaci_o_firmi;
                                    const approved = Boolean(Number(c.is_approved_b2b));

                                    return (
                                        <tr key={c.id} className="hover:bg-slate-50/70">
                                            <td className="px-4 py-3">
                                                <div className="font-bold text-slate-900">{f?.company_name || "Podaci nisu uneti"}</div>
                                                <div className="text-xs text-slate-500">
                                                    {f ? `${f.legal_address}, ${f.postal_code} ${f.city}` : "—"}
                                                </div>
                                            </td>
                                            <td className="px-4 py-3 font-mono text-xs text-slate-600">
                                                <div>PIB: {f?.pib || "—"}</div>
                                                <div>MB: {f?.mb || "—"}</div>
                                            </td>
                                            <td className="px-4 py-3 text-xs">
                                                <div className="font-semibold text-slate-800">{c.first_name} {c.last_name}</div>
                                                <div className="text-slate-500">{c.email}</div>
                                            </td>
                                            <td className="px-4 py-3">
                                                <input
                                                    type="number"
                                                    step="0.5"
                                                    min="0"
                                                    max="100"
                                                    value={discounts[c.id] ?? "0"}
                                                    onChange={(e) => setDiscounts((prev) => ({ ...prev, [c.id]: e.target.value }))}
                                                    className="w-20 rounded-lg border border-slate-300 px-2 py-1 text-center text-xs font-bold"
                                                />
                                            </td>
                                            <td className="px-4 py-3">
                                                <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${approved ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-800"}`}>
                                                    {approved ? "Odobrena" : "Na čekanju"}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3 text-right whitespace-nowrap space-x-1.5">
                                                <button
                                                    type="button"
                                                    onClick={() => saveCompany(c, approved)}
                                                    className="cursor-pointer rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold hover:bg-slate-100"
                                                >
                                                    Sačuvaj rabat
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => saveCompany(c, !approved)}
                                                    className={`cursor-pointer rounded-lg px-2.5 py-1 text-xs font-semibold text-white ${
                                                        approved ? "bg-amber-600 hover:bg-amber-700" : "bg-emerald-600 hover:bg-emerald-700"
                                                    }`}
                                                >
                                                    {approved ? "Povuci" : "Odobri"}
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </AdminLayout>
    );
}
