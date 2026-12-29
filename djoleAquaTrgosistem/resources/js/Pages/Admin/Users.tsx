import React, { useState } from "react";
import { Head, router, useForm } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";
import { Korisnik } from "@/types/models";

interface Paginated<T> {
    data: T[];
    links: { url: string | null; label: string; active: boolean }[];
}

interface UsersProps {
    users: Paginated<Korisnik>;
    filters: { role: string; search: string };
}

export default function Users({ users, filters }: UsersProps) {
    const [search, setSearch] = useState(filters.search || "");
    const [roleFilter, setRoleFilter] = useState(filters.role || "sve");
    const [modalOpen, setModalOpen] = useState(false);

    const { data, setData, post, processing, errors, reset, clearErrors } = useForm({
        first_name: "",
        last_name: "",
        email: "",
        phone: "",
        role: "radnik",
        password: "",
    });

    const applyFilters = (r = roleFilter, s = search) => {
        router.get("/admin/korisnici", { role: r, search: s }, { preserveState: true });
    };

    const updateUser = (u: Korisnik, patch: Partial<{ role: string; is_active: boolean; discount_percentage: number }>) => {
        router.put(
            `/admin/korisnici/${u.id}`,
            {
                role: patch.role ?? u.role,
                is_active: patch.is_active ?? Boolean(Number(u.is_active)),
                discount_percentage: patch.discount_percentage ?? Number(u.discount_percentage ?? 0),
            },
            { preserveScroll: true }
        );
    };

    const createUser = (e: React.FormEvent) => {
        e.preventDefault();
        post("/admin/korisnici", {
            preserveScroll: true,
            onSuccess: () => {
                reset();
                setModalOpen(false);
            },
        });
    };

    return (
        <AdminLayout title="Korisnici i radnici">
            <Head title="Admin korisnici" />

            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4">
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
                        placeholder="Ime, prezime ili email..."
                        className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-600"
                    />
                    <select
                        value={roleFilter}
                        onChange={(e) => {
                            setRoleFilter(e.target.value);
                            applyFilters(e.target.value, search);
                        }}
                        className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    >
                        <option value="sve">Sve role</option>
                        <option value="admin">Admin</option>
                        <option value="radnik">Radnik</option>
                        <option value="kupac">Kupac</option>
                    </select>
                    <button type="submit" className="cursor-pointer rounded-xl bg-slate-800 px-4 py-2 text-sm font-semibold text-white">
                        Traži
                    </button>
                </form>

                <button
                    type="button"
                    onClick={() => {
                        clearErrors();
                        setModalOpen(true);
                    }}
                    className="cursor-pointer rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                >
                    + Novi nalog
                </button>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-slate-50 border-b border-slate-200 text-left text-xs uppercase text-slate-500">
                            <tr>
                                <th className="px-4 py-3">Korisnik</th>
                                <th className="px-4 py-3">Tip</th>
                                <th className="px-4 py-3">Rola</th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3 text-right">Akcije</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {users.data.map((u) => {
                                const active = Boolean(Number(u.is_active));
                                return (
                                    <tr key={u.id} className="hover:bg-slate-50/70">
                                        <td className="px-4 py-3">
                                            <div className="font-semibold text-slate-900">{u.first_name} {u.last_name}</div>
                                            <div className="text-xs text-slate-500">{u.email}</div>
                                        </td>
                                        <td className="px-4 py-3 text-xs text-slate-600">
                                            {u.user_type === "pravno_lice" ? "Pravno lice" : "Fizičko lice"}
                                        </td>
                                        <td className="px-4 py-3">
                                            <select
                                                value={u.role}
                                                onChange={(e) => updateUser(u, { role: e.target.value })}
                                                className="rounded-lg border border-slate-300 px-2 py-1 text-xs font-semibold"
                                            >
                                                <option value="kupac">Kupac</option>
                                                <option value="radnik">Radnik</option>
                                                <option value="admin">Admin</option>
                                            </select>
                                        </td>
                                        <td className="px-4 py-3">
                                            <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${active ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"}`}>
                                                {active ? "Aktivan" : "Deaktiviran"}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                            <button
                                                type="button"
                                                onClick={() => updateUser(u, { is_active: !active })}
                                                className={`cursor-pointer rounded-lg px-3 py-1 text-xs font-semibold ${
                                                    active
                                                        ? "border border-red-200 bg-red-50 text-red-700 hover:bg-red-100"
                                                        : "bg-emerald-600 text-white hover:bg-emerald-700"
                                                }`}
                                            >
                                                {active ? "Deaktiviraj" : "Aktiviraj"}
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

                {users.links.length > 3 && (
                    <div className="flex flex-wrap gap-1 border-t border-slate-200 p-3">
                        {users.links.map((link, i) => (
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

            {modalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4" onClick={() => setModalOpen(false)}>
                    <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
                        <h2 className="text-lg font-bold text-slate-900 mb-4">Novi admin / radnik nalog</h2>

                        {Object.values(errors)[0] && (
                            <div className="mb-3 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                                {Object.values(errors)[0]}
                            </div>
                        )}

                        <form onSubmit={createUser} className="space-y-3 text-sm">
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="text-xs font-semibold text-slate-600">Ime *</label>
                                    <input required value={data.first_name} onChange={(e) => setData("first_name", e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2" />
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-slate-600">Prezime *</label>
                                    <input required value={data.last_name} onChange={(e) => setData("last_name", e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2" />
                                </div>
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-slate-600">Email *</label>
                                <input required type="email" value={data.email} onChange={(e) => setData("email", e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2" />
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-slate-600">Telefon</label>
                                <input value={data.phone} onChange={(e) => setData("phone", e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2" />
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-slate-600">Rola *</label>
                                <select value={data.role} onChange={(e) => setData("role", e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2">
                                    <option value="radnik">Radnik</option>
                                    <option value="admin">Admin</option>
                                    <option value="kupac">Kupac</option>
                                </select>
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-slate-600">Lozinka (min. 8) *</label>
                                <input required type="password" minLength={8} value={data.password} onChange={(e) => setData("password", e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2" />
                            </div>
                            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                                <button type="button" onClick={() => setModalOpen(false)} className="cursor-pointer rounded-xl border border-slate-300 px-4 py-2 font-semibold">Otkaži</button>
                                <button type="submit" disabled={processing} className="cursor-pointer rounded-xl bg-blue-600 px-5 py-2 font-semibold text-white hover:bg-blue-700 disabled:opacity-50">
                                    Kreiraj
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
