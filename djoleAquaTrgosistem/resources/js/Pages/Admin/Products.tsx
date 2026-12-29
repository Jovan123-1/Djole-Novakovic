import React, { useState } from "react";
import { Head, router, useForm, usePage } from "@inertiajs/react";
import { PageProps } from "@inertiajs/core";
import AdminLayout from "@/Layouts/AdminLayout";
import { JedinicaMere, Kategorija, Korisnik, PoreskaStopa, Product, Proizvodjac } from "@/types/models";

interface Paginated<T> {
    data: T[];
    links: { url: string | null; label: string; active: boolean }[];
}

interface ProductsProps {
    products: Paginated<Product>;
    filters: { search: string; category_id: string; stock: string };
    kategorije: Pick<Kategorija, "id" | "name" | "parent_id">[];
    proizvodjaci: Pick<Proizvodjac, "id" | "naziv">[];
    jediniceMere: JedinicaMere[];
    poreskeStope: PoreskaStopa[];
    dobavljaci: { id: number; naziv: string }[];
}

export default function Products({
    products,
    filters,
    kategorije,
    proizvodjaci,
    jediniceMere,
    poreskeStope,
    dobavljaci,
}: ProductsProps) {
    const { auth } = usePage<PageProps & { auth: { user: Korisnik } }>().props;
    const isAdmin = auth.user?.role === "admin";

    const [search, setSearch] = useState(filters.search || "");
    const [categoryId, setCategoryId] = useState(filters.category_id || "");
    const [stock, setStock] = useState(filters.stock || "");
    const [modalOpen, setModalOpen] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);

    const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm({
        category_id: kategorije[0]?.id ? String(kategorije[0].id) : "",
        sku: "",
        kataloski_broj: "",
        name: "",
        kratak_naziv: "",
        proizvodjac_id: "",
        dobavljac_id: dobavljaci[0]?.id ? String(dobavljaci[0].id) : "",
        material: "",
        dimensions: "",
        description: "",
        jm_id: "1",
        poreska_stopa_id: "1",
        nabavna_cena: "0",
        vpc: "0",
        price: "0",
        stock_quantity: "0",
        min_zaliha: "1",
        lokacija: "",
        warranty_months: "0",
        barkod: "",
        is_set: false,
        na_vagu: false,
        usluga: false,
        is_active: true,
    });

    const applyFilters = (s = search, c = categoryId, st = stock) => {
        router.get("/admin/proizvodi", { search: s, category_id: c, stock: st }, { preserveState: true });
    };

    const openCreate = () => {
        clearErrors();
        reset();
        setEditingId(null);
        setModalOpen(true);
    };

    const openEdit = (p: Product) => {
        clearErrors();
        setEditingId(p.id);
        setData({
            category_id: String(p.category_id || ""),
            sku: p.sku || "",
            kataloski_broj: p.kataloski_broj || "",
            name: p.name || "",
            kratak_naziv: p.kratak_naziv || "",
            proizvodjac_id: p.proizvodjac_id ? String(p.proizvodjac_id) : "",
            dobavljac_id: p.dobavljac_id ? String(p.dobavljac_id) : "",
            material: p.material || "",
            dimensions: p.dimensions || "",
            description: p.description || "",
            jm_id: String(p.jm_id || 1),
            poreska_stopa_id: String(p.poreska_stopa_id || 1),
            nabavna_cena: String(p.nabavna_cena ?? 0),
            vpc: String(p.vpc ?? 0),
            price: String(p.price ?? 0),
            stock_quantity: String(p.stock_quantity ?? 0),
            min_zaliha: String(p.min_zaliha ?? 0),
            lokacija: p.lokacija || "",
            warranty_months: String(p.warranty_months ?? 0),
            barkod: p.glavni_barkod?.barkod || "",
            is_set: Boolean(p.is_set),
            na_vagu: Boolean(p.na_vagu),
            usluga: Boolean(p.usluga),
            is_active: Boolean(p.is_active),
        });
        setModalOpen(true);
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        const opts = { preserveScroll: true, onSuccess: () => setModalOpen(false) };
        if (editingId) {
            put(`/admin/proizvodi/${editingId}`, opts);
        } else {
            post("/admin/proizvodi", opts);
        }
    };

    const removeProduct = (p: Product) => {
        if (!window.confirm(`Obrisati proizvod "${p.name}"?`)) return;
        router.delete(`/admin/proizvodi/${p.id}`, { preserveScroll: true });
    };

    const errorMsg = Object.values(errors)[0];

    return (
        <AdminLayout title="Proizvodi">
            <Head title="Admin proizvodi" />

            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4">
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        applyFilters();
                    }}
                    className="flex flex-wrap flex-1 gap-2"
                >
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Naziv, šifra ili barkod..."
                        className="flex-1 min-w-[200px] rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-600"
                    />
                    <select
                        value={categoryId}
                        onChange={(e) => {
                            setCategoryId(e.target.value);
                            applyFilters(search, e.target.value, stock);
                        }}
                        className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    >
                        <option value="">Sve kategorije</option>
                        {kategorije.map((k) => (
                            <option key={k.id} value={k.id}>{k.name}</option>
                        ))}
                    </select>
                    <select
                        value={stock}
                        onChange={(e) => {
                            setStock(e.target.value);
                            applyFilters(search, categoryId, e.target.value);
                        }}
                        className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    >
                        <option value="">Sve zalihe</option>
                        <option value="low">Ispod min. zalihe</option>
                        <option value="out">Nema na stanju</option>
                    </select>
                    <button
                        type="submit"
                        className="cursor-pointer rounded-xl bg-slate-800 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-900"
                    >
                        Filtriraj
                    </button>
                </form>

                <button
                    type="button"
                    onClick={openCreate}
                    className="cursor-pointer rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                >
                    + Novi proizvod
                </button>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-slate-50 border-b border-slate-200 text-left text-xs uppercase text-slate-500">
                            <tr>
                                <th className="px-4 py-3">Šifra / Barkod</th>
                                <th className="px-4 py-3">Naziv</th>
                                <th className="px-4 py-3">Cena (MPC)</th>
                                <th className="px-4 py-3">Zaliha</th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3 text-right">Akcije</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {products.data.map((p) => (
                                <tr key={p.id} className="hover:bg-slate-50/70">
                                    <td className="px-4 py-3 font-mono text-xs text-slate-600">
                                        <div>{p.sku}</div>
                                        <div className="text-[11px] text-slate-400">{p.glavni_barkod?.barkod || "—"}</div>
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="font-semibold text-slate-900">{p.name}</div>
                                        <div className="text-xs text-slate-500">
                                            {p.proizvodjac?.naziv || p.brand || "—"} • {p.lokacija || "—"}
                                        </div>
                                    </td>
                                    <td className="px-4 py-3 font-bold text-blue-600 whitespace-nowrap">
                                        {Number(p.price).toLocaleString("sr-RS")} RSD
                                    </td>
                                    <td className="px-4 py-3 whitespace-nowrap">
                                        <span className={`font-bold ${!p.usluga && p.stock_quantity < (p.min_zaliha ?? 0) ? "text-red-600" : "text-slate-800"}`}>
                                            {p.stock_quantity}
                                        </span>{" "}
                                        <span className="text-xs text-slate-400">{p.jedinica_mere?.oznaka || p.unit}</span>
                                    </td>
                                    <td className="px-4 py-3">
                                        <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${p.is_active ? "bg-emerald-100 text-emerald-700" : "bg-slate-200 text-slate-600"}`}>
                                            {p.is_active ? "Aktivan" : "Neaktivan"}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 text-right whitespace-nowrap space-x-1.5">
                                        <button
                                            type="button"
                                            onClick={() => openEdit(p)}
                                            className="cursor-pointer rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold hover:bg-slate-100"
                                        >
                                            Izmeni
                                        </button>
                                        {isAdmin && (
                                            <button
                                                type="button"
                                                onClick={() => removeProduct(p)}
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

                {products.links.length > 3 && (
                    <div className="flex flex-wrap gap-1 border-t border-slate-200 p-3">
                        {products.links.map((link, i) => (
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
                    <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
                        <h2 className="text-lg font-bold text-slate-900 mb-4">
                            {editingId ? "Izmena proizvoda" : "Novi proizvod"}
                        </h2>

                        {errorMsg && (
                            <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-sm text-red-700">
                                {errorMsg}
                            </div>
                        )}

                        <form onSubmit={submit} className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                            <div className="sm:col-span-2">
                                <label className="text-xs font-semibold text-slate-600">Naziv *</label>
                                <input required value={data.name} onChange={(e) => setData("name", e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2" />
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-slate-600">Šifra (SKU) *</label>
                                <input required value={data.sku} onChange={(e) => setData("sku", e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2" />
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-slate-600">Barkod (EAN-13)</label>
                                <input value={data.barkod} onChange={(e) => setData("barkod", e.target.value)} placeholder="Auto ako prazno" className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2" />
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-slate-600">Kategorija *</label>
                                <select required value={data.category_id} onChange={(e) => setData("category_id", e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2">
                                    {kategorije.map((k) => <option key={k.id} value={k.id}>{k.name}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-slate-600">Proizvođač</label>
                                <select value={data.proizvodjac_id} onChange={(e) => setData("proizvodjac_id", e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2">
                                    <option value="">—</option>
                                    {proizvodjaci.map((m) => <option key={m.id} value={m.id}>{m.naziv}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-slate-600">Jedinica mere *</label>
                                <select value={data.jm_id} onChange={(e) => setData("jm_id", e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2">
                                    {jediniceMere.map((j) => <option key={j.id} value={j.id}>{j.oznaka} — {j.naziv}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-slate-600">Poreska stopa *</label>
                                <select value={data.poreska_stopa_id} onChange={(e) => setData("poreska_stopa_id", e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2">
                                    {poreskeStope.map((p) => <option key={p.id} value={p.id}>{p.oznaka} ({p.stopa}%)</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-slate-600">Nabavna cena</label>
                                <input type="number" step="0.01" min="0" value={data.nabavna_cena} onChange={(e) => setData("nabavna_cena", e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2" />
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-slate-600">VPC (bez PDV)</label>
                                <input type="number" step="0.01" min="0" value={data.vpc} onChange={(e) => setData("vpc", e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2" />
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-slate-600">MPC (sa PDV) *</label>
                                <input required type="number" step="0.01" min="0" value={data.price} onChange={(e) => setData("price", e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2" />
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-slate-600">Zaliha *</label>
                                <input required type="number" step="0.001" min="0" value={data.stock_quantity} onChange={(e) => setData("stock_quantity", e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2" />
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-slate-600">Min. zaliha</label>
                                <input type="number" step="0.001" min="0" value={data.min_zaliha} onChange={(e) => setData("min_zaliha", e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2" />
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-slate-600">Lokacija</label>
                                <input value={data.lokacija} onChange={(e) => setData("lokacija", e.target.value)} placeholder="npr. R1-P2" className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2" />
                            </div>
                            <div className="sm:col-span-2">
                                <label className="text-xs font-semibold text-slate-600">Opis</label>
                                <textarea rows={2} value={data.description} onChange={(e) => setData("description", e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2" />
                            </div>
                            <div className="sm:col-span-2 flex flex-wrap gap-4 pt-1 text-xs font-semibold text-slate-700">
                                <label className="flex items-center gap-1.5"><input type="checkbox" checked={data.is_active} onChange={(e) => setData("is_active", e.target.checked)} /> Aktivan</label>
                                <label className="flex items-center gap-1.5"><input type="checkbox" checked={data.na_vagu} onChange={(e) => setData("na_vagu", e.target.checked)} /> Na vagu (decimala)</label>
                                <label className="flex items-center gap-1.5"><input type="checkbox" checked={data.is_set} onChange={(e) => setData("is_set", e.target.checked)} /> Set</label>
                                <label className="flex items-center gap-1.5"><input type="checkbox" checked={data.usluga} onChange={(e) => setData("usluga", e.target.checked)} /> Usluga</label>
                            </div>
                            <div className="sm:col-span-2 flex justify-end gap-2 pt-3 border-t border-slate-100">
                                <button type="button" onClick={() => setModalOpen(false)} className="cursor-pointer rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold">
                                    Otkaži
                                </button>
                                <button type="submit" disabled={processing} className="cursor-pointer rounded-xl bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50">
                                    {processing ? "Čuvanje..." : "Sačuvaj"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
