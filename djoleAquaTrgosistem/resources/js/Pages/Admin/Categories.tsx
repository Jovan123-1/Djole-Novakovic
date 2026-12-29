import React, { useState } from "react";
import { Head, router, useForm, usePage } from "@inertiajs/react";
import { PageProps } from "@inertiajs/core";
import AdminLayout from "@/Layouts/AdminLayout";
import { Kategorija, Korisnik } from "@/types/models";

interface CategoryRow extends Kategorija {
    proizvodi_count: number;
}

interface CategoriesProps {
    categories: CategoryRow[];
    parents: Pick<Kategorija, "id" | "name">[];
}

export default function Categories({ categories, parents }: CategoriesProps) {
    const { auth } = usePage<PageProps & { auth: { user: Korisnik } }>().props;
    const isAdmin = auth.user?.role === "admin";

    const [modalOpen, setModalOpen] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);

    const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm({
        name: "",
        slug: "",
        parent_id: "",
        image_url: "",
        redosled: "0",
        is_active: true,
    });

    const openCreate = () => {
        clearErrors();
        reset();
        setEditingId(null);
        setModalOpen(true);
    };

    const openEdit = (c: CategoryRow) => {
        clearErrors();
        setEditingId(c.id);
        setData({
            name: c.name,
            slug: c.slug,
            parent_id: c.parent_id ? String(c.parent_id) : "",
            image_url: c.image_url || "",
            redosled: String(c.redosled ?? 0),
            is_active: Boolean(c.is_active),
        });
        setModalOpen(true);
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        const opts = { preserveScroll: true, onSuccess: () => setModalOpen(false) };
        if (editingId) {
            put(`/admin/kategorije/${editingId}`, opts);
        } else {
            post("/admin/kategorije", opts);
        }
    };

    const removeCategory = (c: CategoryRow) => {
        if (!window.confirm(`Obrisati kategoriju "${c.name}"?`)) return;
        router.delete(`/admin/kategorije/${c.id}`, { preserveScroll: true });
    };

    return (
        <AdminLayout title="Kategorije">
            <Head title="Admin kategorije" />

            <div className="mb-4 flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4">
                <p className="text-sm text-slate-600">Ukupno: <strong>{categories.length}</strong> kategorija</p>
                <button
                    type="button"
                    onClick={openCreate}
                    className="cursor-pointer rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                >
                    + Nova kategorija
                </button>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-slate-50 border-b border-slate-200 text-left text-xs uppercase text-slate-500">
                            <tr>
                                <th className="px-4 py-3">Naziv</th>
                                <th className="px-4 py-3">Slug</th>
                                <th className="px-4 py-3">Nadkategorija</th>
                                <th className="px-4 py-3 text-right">Proizvodi</th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3 text-right">Akcije</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {categories.map((c) => (
                                <tr key={c.id} className="hover:bg-slate-50/70">
                                    <td className={`px-4 py-2.5 ${c.parent_id ? "pl-8 text-slate-700" : "font-bold text-slate-900"}`}>
                                        {c.parent_id ? "↳ " : ""}{c.name}
                                    </td>
                                    <td className="px-4 py-2.5 font-mono text-xs text-slate-500">{c.slug}</td>
                                    <td className="px-4 py-2.5 text-xs text-slate-500">{c.parent?.name || "—"}</td>
                                    <td className="px-4 py-2.5 text-right font-semibold">{c.proizvodi_count}</td>
                                    <td className="px-4 py-2.5">
                                        <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${c.is_active ? "bg-emerald-100 text-emerald-700" : "bg-slate-200 text-slate-600"}`}>
                                            {c.is_active ? "Aktivna" : "Neaktivna"}
                                        </span>
                                    </td>
                                    <td className="px-4 py-2.5 text-right whitespace-nowrap space-x-1.5">
                                        <button
                                            type="button"
                                            onClick={() => openEdit(c)}
                                            className="cursor-pointer rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold hover:bg-slate-100"
                                        >
                                            Izmeni
                                        </button>
                                        {isAdmin && (
                                            <button
                                                type="button"
                                                onClick={() => removeCategory(c)}
                                                className="cursor-pointer rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700 hover:bg-red-100"
                                            >
                                                Obriši
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {modalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4" onClick={() => setModalOpen(false)}>
                    <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
                        <h2 className="text-lg font-bold text-slate-900 mb-4">
                            {editingId ? "Izmena kategorije" : "Nova kategorija"}
                        </h2>

                        {Object.values(errors)[0] && (
                            <div className="mb-3 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                                {Object.values(errors)[0]}
                            </div>
                        )}

                        <form onSubmit={submit} className="space-y-3 text-sm">
                            <div>
                                <label className="text-xs font-semibold text-slate-600">Naziv *</label>
                                <input required value={data.name} onChange={(e) => setData("name", e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2" />
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-slate-600">Slug {editingId ? "*" : "(auto)"}</label>
                                <input required={Boolean(editingId)} value={data.slug} onChange={(e) => setData("slug", e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2" />
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-slate-600">Nadkategorija</label>
                                <select value={data.parent_id} onChange={(e) => setData("parent_id", e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2">
                                    <option value="">— Glavna kategorija —</option>
                                    {parents.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-slate-600">Putanja slike</label>
                                <input value={data.image_url} onChange={(e) => setData("image_url", e.target.value)} placeholder="/images/kategorije/..." className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2" />
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-24">
                                    <label className="text-xs font-semibold text-slate-600">Redosled</label>
                                    <input type="number" value={data.redosled} onChange={(e) => setData("redosled", e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2" />
                                </div>
                                <label className="mt-5 flex items-center gap-2 text-xs font-semibold">
                                    <input type="checkbox" checked={data.is_active} onChange={(e) => setData("is_active", e.target.checked)} />
                                    Aktivna
                                </label>
                            </div>
                            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                                <button type="button" onClick={() => setModalOpen(false)} className="cursor-pointer rounded-xl border border-slate-300 px-4 py-2 font-semibold">Otkaži</button>
                                <button type="submit" disabled={processing} className="cursor-pointer rounded-xl bg-blue-600 px-5 py-2 font-semibold text-white hover:bg-blue-700 disabled:opacity-50">
                                    Sačuvaj
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
