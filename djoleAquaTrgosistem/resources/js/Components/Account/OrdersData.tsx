import React, { useState } from "react";
import { router } from "@inertiajs/react";
import { OrderStatus, PaymentMethod, Porudzbina } from "@/types/models";

interface OrdersDataProps {
    orders: Porudzbina[];
}

const STATUS_META: Record<OrderStatus, { label: string; badgeClass: string; dotClass: string }> = {
    na_cekanju: {
        label: "Na čekanju",
        badgeClass: "bg-amber-100 text-amber-800 border-amber-200",
        dotClass: "bg-amber-500",
    },
    u_obradi: {
        label: "U obradi",
        badgeClass: "bg-blue-100 text-blue-800 border-blue-200",
        dotClass: "bg-blue-500",
    },
    poslato: {
        label: "Poslato",
        badgeClass: "bg-indigo-100 text-indigo-800 border-indigo-200",
        dotClass: "bg-indigo-500",
    },
    isporuceno: {
        label: "Isporučeno",
        badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-200",
        dotClass: "bg-emerald-500",
    },
    otkazano: {
        label: "Otkazano",
        badgeClass: "bg-red-100 text-red-700 border-red-200",
        dotClass: "bg-red-500",
    },
};

const PAYMENT_LABELS: Record<PaymentMethod, string> = {
    pouzece: "Pouzeće",
    kartica: "Platna kartica",
    virman: "Virman (B2B)",
};

export default function OrdersData({ orders }: OrdersDataProps) {
    const [statusFilter, setStatusFilter] = useState<"sve" | OrderStatus>("sve");
    const [expandedIds, setExpandedIds] = useState<number[]>(() =>
        orders.length > 0 ? [orders[0].id] : []
    );
    const [cancelingId, setCancelingId] = useState<number | null>(null);

    const filteredOrders =
        statusFilter === "sve"
            ? orders
            : orders.filter((o) => o.status === statusFilter);

    const toggleExpand = (id: number) => {
        setExpandedIds((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        );
    };

    const handleCancelOrder = (orderId: number) => {
        if (!window.confirm(`Da li ste sigurni da želite da otkažete porudžbinu #${orderId}?`)) {
            return;
        }

        setCancelingId(orderId);
        router.post(
            route("settings.orders.cancel", orderId),
            {},
            {
                preserveScroll: true,
                onFinish: () => setCancelingId(null),
            }
        );
    };

    const formatDate = (iso?: string | null) => {
        if (!iso) return "—";
        return new Date(iso).toLocaleDateString("sr-RS", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    const filterButtons: { key: "sve" | OrderStatus; label: string }[] = [
        { key: "sve", label: "Sve" },
        { key: "na_cekanju", label: "Na čekanju" },
        { key: "u_obradi", label: "U obradi" },
        { key: "poslato", label: "Poslato" },
        { key: "isporuceno", label: "Isporučeno" },
        { key: "otkazano", label: "Otkazano" },
    ];

    return (
        <div className="w-full h-full flex flex-col min-h-0">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-gradient-to-r from-slate-50 via-blue-50/40 to-slate-50 p-4 sm:p-5 mb-4 shrink-0">
                <div>
                    <div className="flex flex-wrap items-center gap-2">
                        <h1 className="text-lg sm:text-xl font-bold text-slate-900">
                            Porudžbine
                        </h1>
                        <span className="inline-flex items-center rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
                            {orders.length} {orders.length === 1 ? "porudžbina" : "porudžbina"}
                        </span>
                    </div>
                    <p className="text-sm text-slate-500 mt-0.5">
                        Pregledajte istoriju porudžbina, stavke, statuse isporuke i fakture.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => router.visit("/")}
                    className="cursor-pointer rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 shrink-0"
                >
                    Nova kupovina
                </button>
            </div>

            {orders.length > 0 && (
                <div className="mb-4 flex items-center gap-1.5 overflow-x-auto pb-1 shrink-0">
                    {filterButtons.map((btn) => {
                        const active = statusFilter === btn.key;
                        return (
                            <button
                                key={btn.key}
                                type="button"
                                onClick={() => setStatusFilter(btn.key)}
                                className={`cursor-pointer whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                                    active
                                        ? "bg-blue-600 text-white shadow-2xs"
                                        : "border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                                }`}
                            >
                                {btn.label}
                            </button>
                        );
                    })}
                </div>
            )}

            <div className="flex-1 min-h-0 overflow-y-auto pr-1 space-y-4">
                {orders.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/60 p-8 text-center">
                        <p className="text-sm font-medium text-slate-600 mb-4">
                            Još uvek nemate nijednu kreiranu porudžbinu.
                        </p>
                        <button
                            type="button"
                            onClick={() => router.visit("/")}
                            className="cursor-pointer rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
                        >
                            Započni kupovinu
                        </button>
                    </div>
                ) : filteredOrders.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/60 p-8 text-center">
                        <p className="text-sm font-medium text-slate-600">
                            Nema porudžbina za izabrani status.
                        </p>
                    </div>
                ) : (
                    filteredOrders.map((order) => {
                        const meta = STATUS_META[order.status] ?? STATUS_META.na_cekanju;
                        const isExpanded = expandedIds.includes(order.id);
                        const stavke = order.stavke ?? [];

                        return (
                            <div
                                key={order.id}
                                className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-4 sm:p-5 transition-colors hover:border-slate-300/80"
                            >
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                    <div className="space-y-1">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span className="text-base font-bold text-slate-900">
                                                Porudžbina #{order.id}
                                            </span>
                                            <span
                                                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${meta.badgeClass}`}
                                            >
                                                <span className={`h-1.5 w-1.5 rounded-full ${meta.dotClass}`} />
                                                {meta.label}
                                            </span>
                                            <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-xs font-medium text-slate-600">
                                                {PAYMENT_LABELS[order.payment_method] ?? order.payment_method}
                                            </span>
                                        </div>
                                        <p className="text-xs text-slate-500">
                                            Kreirano: {formatDate(order.created_at)} •{" "}
                                            {stavke.length} {stavke.length === 1 ? "stavka" : "stavki"}
                                        </p>
                                    </div>

                                    <div className="flex items-center justify-between sm:justify-end gap-3">
                                        <div className="text-left sm:text-right">
                                            <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                                                Ukupno
                                            </span>
                                            <span className="text-base font-extrabold text-blue-600">
                                                {Number(order.total_amount).toLocaleString("sr-RS")} RSD
                                            </span>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => toggleExpand(order.id)}
                                            className="cursor-pointer rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
                                        >
                                            {isExpanded ? "Sakrij detalje" : "Detalji"}
                                        </button>
                                    </div>
                                </div>

                                {isExpanded && (
                                    <div className="mt-4 pt-4 border-t border-slate-200/80 space-y-4">
                                        {stavke.length > 0 && (
                                            <div className="space-y-2">
                                                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                                                    Stavke porudžbine
                                                </h4>
                                                <div className="space-y-2">
                                                    {stavke.map((item) => {
                                                        const prod = item.proizvod;
                                                        const unitLabel =
                                                            prod?.jedinica_mere?.oznaka || prod?.unit || "kom";

                                                        return (
                                                            <div
                                                                key={item.id}
                                                                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-white p-2.5 sm:p-3"
                                                            >
                                                                <div className="flex items-center gap-3 min-w-0">
                                                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-slate-50 p-1">
                                                                        <img
                                                                            src={
                                                                                prod?.image_url ||
                                                                                "/images/placeholder-product.png"
                                                                            }
                                                                            alt={prod?.name || "Proizvod"}
                                                                            className="max-h-full max-w-full object-contain"
                                                                        />
                                                                    </div>
                                                                    <div className="min-w-0">
                                                                        {prod ? (
                                                                            <button
                                                                                type="button"
                                                                                onClick={() =>
                                                                                    router.visit(`/proizvod/${prod.id}`)
                                                                                }
                                                                                className="cursor-pointer truncate block text-left text-sm font-semibold text-slate-800 hover:text-blue-600 transition-colors"
                                                                            >
                                                                                {prod.name}
                                                                            </button>
                                                                        ) : (
                                                                            <span className="text-sm font-semibold text-slate-500">
                                                                                Uklonjen artikal
                                                                            </span>
                                                                        )}
                                                                        <p className="text-xs text-slate-500">
                                                                            {item.quantity} {unitLabel} ×{" "}
                                                                            {Number(item.unit_price).toLocaleString("sr-RS")}{" "}
                                                                            RSD
                                                                            {Number(item.discount_applied) > 0 && (
                                                                                <span className="ml-1.5 text-emerald-600 font-semibold">
                                                                                    (-{item.discount_applied}%)
                                                                                </span>
                                                                            )}
                                                                        </p>
                                                                    </div>
                                                                </div>

                                                                <span className="shrink-0 text-sm font-bold text-slate-900">
                                                                    {Number(item.total_price).toLocaleString("sr-RS")} RSD
                                                                </span>
                                                            </div>
                                                        );
                                                    })}
                                                </div>
                                            </div>
                                        )}

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                                            {order.adresa && (
                                                <div className="rounded-xl border border-slate-200/80 bg-white p-3">
                                                    <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                                                        Adresa isporuke
                                                    </span>
                                                    <p className="font-semibold text-slate-800">
                                                        {order.adresa.street} {order.adresa.number},{" "}
                                                        {order.adresa.postal_code} {order.adresa.city}
                                                    </p>
                                                    {order.adresa.recipient_name && (
                                                        <p className="text-slate-500 mt-0.5">
                                                            Primalac: {order.adresa.recipient_name}
                                                        </p>
                                                    )}
                                                </div>
                                            )}

                                            {order.faktura && (
                                                <div className="rounded-xl border border-slate-200/80 bg-white p-3">
                                                    <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                                                        Faktura
                                                    </span>
                                                    <p className="font-semibold text-slate-800">
                                                        Br. {order.faktura.invoice_number}
                                                    </p>
                                                    <p className="text-slate-500 mt-0.5">
                                                        Izdato: {formatDate(order.faktura.issued_at)}
                                                    </p>
                                                </div>
                                            )}
                                        </div>

                                        {order.notes && (
                                            <div className="rounded-xl border border-slate-200/80 bg-white p-3 text-xs text-slate-600">
                                                <span className="font-semibold text-slate-700">Napomena: </span>
                                                {order.notes}
                                            </div>
                                        )}

                                        {order.status === "na_cekanju" && (
                                            <div className="flex justify-end pt-1">
                                                <button
                                                    type="button"
                                                    disabled={cancelingId === order.id}
                                                    onClick={() => handleCancelOrder(order.id)}
                                                    className="cursor-pointer rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700 transition-colors hover:bg-red-100 disabled:opacity-50"
                                                >
                                                    {cancelingId === order.id
                                                        ? "Otkazivanje..."
                                                        : "Otkaži porudžbinu"}
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
}
