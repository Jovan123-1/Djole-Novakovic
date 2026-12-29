import React, { useState, useEffect } from "react";
import { useForm, router } from "@inertiajs/react";
import { Korisnik, AdresaKorisnika } from "@/types/models";
import { ICartItem } from "./CartItem";
import AddressForm from "../Account/AddressForm";

interface CartFormProps {
    user?: Korisnik | null;
    adrese?: AdresaKorisnika[];
    cartList: ICartItem[];
    ukupnaCena: number;
}

type StepId = "podaci" | "adresa" | "placanje";

export default ({
    user,
    adrese = [],
    cartList,
    ukupnaCena,
}: CartFormProps) => {
    const isGuest = !user;

    const steps: { id: StepId; label: string }[] = isGuest
        ? [
            { id: "podaci", label: "Podaci" },
            { id: "adresa", label: "Adresa" },
            { id: "placanje", label: "Plaćanje" },
        ]
        : [
            { id: "adresa", label: "Adresa" },
            { id: "placanje", label: "Plaćanje" },
        ];

    const [step, setStep] = useState<StepId>(steps[0].id);

    const defaultAdresa =
        adrese.find((a) => Number(a.is_default) === 1) || adrese[0] || null;

    const [selectedAddressKey, setSelectedAddressKey] = useState<number | null>(
        defaultAdresa ? defaultAdresa.id : null
    );
    const [useNewAddress, setUseNewAddress] = useState<boolean>(
        adrese.length === 0
    );

    const { data, setData, post, processing, errors, clearErrors } = useForm({
        is_guest: isGuest,

        first_name: user?.first_name ?? "",
        last_name: user?.last_name ?? "",
        email: user?.email ?? "",
        phone: user?.phone ?? "",

        address_type: (defaultAdresa ? defaultAdresa.address_type : "dostava") as
            | "dostava"
            | "gradiliste",
        recipient_name: defaultAdresa
            ? defaultAdresa.recipient_name || ""
            : user
                ? `${user.first_name ?? ""} ${user.last_name ?? ""}`.trim()
                : "",
        street: defaultAdresa ? defaultAdresa.street : "",
        number: defaultAdresa ? String(defaultAdresa.number) : "",
        city: defaultAdresa ? defaultAdresa.city : "",
        postal_code: defaultAdresa ? String(defaultAdresa.postal_code) : "",
        country: defaultAdresa ? defaultAdresa.country || "Srbija" : "Srbija",
        payment_method: "pouzece" as "pouzece" | "virman" | "kartica",
        note: "",
    });

    const selectAddress = (adr: AdresaKorisnika) => {
        setSelectedAddressKey(adr.id);
        setUseNewAddress(false);
        setData((prev) => ({
            ...prev,
            address_type: adr.address_type as "dostava" | "gradiliste",
            recipient_name: adr.recipient_name || "",
            street: adr.street,
            number: String(adr.number),
            city: adr.city,
            postal_code: String(adr.postal_code),
            country: adr.country || "Srbija",
        }));
        clearErrors("address_type", "street", "number", "city", "postal_code");
    };

    useEffect(() => {
        if (adrese.length > 0 && !useNewAddress && selectedAddressKey === null) {
            const podrazumevana =
                adrese.find((x) => Number(x.is_default) === 1) || adrese[0];
            selectAddress(podrazumevana);
        }
    }, [adrese]);

    const currentStepIndex = steps.findIndex((s) => s.id === step);

    const handleNext = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        if (currentStepIndex < steps.length - 1) {
            setStep(steps[currentStepIndex + 1].id);
        }
    };

    const handleBack = () => {
        if (currentStepIndex > 0) {
            setStep(steps[currentStepIndex - 1].id);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (cartList.length === 0) return;

        post(route("porudzbina.store"), {
            preserveScroll: true,
            onError: (err) => console.log("Greška validacije:", err),
        });
    };

    const errorList = Object.values(errors).filter(Boolean);

    return (
        <form
            onSubmit={handleSubmit}
            className="w-full rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col justify-between min-h-[380px]"
        >
            <div>
                <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-4 mb-5">
                    <div className="flex items-center gap-4">
                        {steps.map((s, idx) => {
                            const isActive = step === s.id;
                            const isDone = currentStepIndex > idx;
                            return (
                                <button
                                    key={s.id}
                                    type="button"
                                    onClick={() => setStep(s.id)}
                                    className="flex items-center gap-2 cursor-pointer"
                                >
                                    <span
                                        className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition ${isActive
                                                ? "bg-blue-600 text-white"
                                                : isDone
                                                    ? "bg-emerald-500 text-white"
                                                    : "bg-slate-100 text-slate-500"
                                            }`}
                                    >
                                        {idx + 1}
                                    </span>
                                    <span
                                        className={`text-xs sm:text-sm font-semibold ${isActive ? "text-slate-900" : "text-slate-400"
                                            }`}
                                    >
                                        {s.label}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    {!isGuest && (
                        <span className="hidden sm:inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
                            {user.first_name} {user.last_name}
                        </span>
                    )}
                </div>

                {errorList.length > 0 && (
                    <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                        {errorList[0]}
                    </div>
                )}

                {step === "podaci" && isGuest && (
                    <div className="space-y-4">
                        <div className="flex items-center justify-between gap-2">
                            <h2 className="text-base font-bold text-slate-900">
                                Podaci za porudžbinu
                            </h2>
                            <button
                                type="button"
                                onClick={() => router.visit("/login")}
                                className="cursor-pointer text-xs font-semibold text-blue-600 hover:text-blue-700"
                            >
                                Već imate nalog? Prijavite se
                            </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                                <label className="block text-xs font-medium text-slate-700 mb-1">
                                    Ime
                                </label>
                                <input
                                    type="text"
                                    value={data.first_name}
                                    onChange={(e) => {
                                        setData("first_name", e.target.value);
                                        clearErrors("first_name");
                                    }}
                                    placeholder="Petar"
                                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                                />
                                {errors.first_name && (
                                    <p className="mt-1 text-xs text-red-600">
                                        {errors.first_name}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-slate-700 mb-1">
                                    Prezime
                                </label>
                                <input
                                    type="text"
                                    value={data.last_name}
                                    onChange={(e) => {
                                        setData("last_name", e.target.value);
                                        clearErrors("last_name");
                                    }}
                                    placeholder="Petrović"
                                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                                />
                                {errors.last_name && (
                                    <p className="mt-1 text-xs text-red-600">
                                        {errors.last_name}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-slate-700 mb-1">
                                    Email adresa
                                </label>
                                <input
                                    type="email"
                                    value={data.email}
                                    onChange={(e) => {
                                        setData("email", e.target.value);
                                        clearErrors("email");
                                    }}
                                    placeholder="petar@email.com"
                                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                                />
                                {errors.email && (
                                    <p className="mt-1 text-xs text-red-600">
                                        {errors.email}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-slate-700 mb-1">
                                    Telefon
                                </label>
                                <input
                                    type="tel"
                                    value={data.phone}
                                    onChange={(e) => {
                                        setData("phone", e.target.value);
                                        clearErrors("phone");
                                    }}
                                    placeholder="06X XXX XXXX"
                                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                                />
                                {errors.phone && (
                                    <p className="mt-1 text-xs text-red-600">
                                        {errors.phone}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                {step === "adresa" && (
                    <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                            <h2 className="text-base font-bold text-slate-900">
                                Adresa za dostavu
                            </h2>
                            {adrese.length > 0 && (
                                <span className="inline-flex items-center rounded-full bg-blue-100 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
                                    {adrese.length}{" "}
                                    {adrese.length === 1
                                        ? "sačuvana adresa"
                                        : "sačuvanih adresa"}
                                </span>
                            )}
                        </div>

                        {adrese.length === 0 && !useNewAddress && (
                            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/60 p-6 text-center">
                                <p className="text-sm font-medium text-slate-600 mb-3">
                                    Nemate unetu adresu. Molimo vas da unesete svoju adresu.
                                </p>
                                <button
                                    type="button"
                                    onClick={() => setUseNewAddress(true)}
                                    className="cursor-pointer rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
                                >
                                    + Dodaj adresu
                                </button>
                            </div>
                        )}

                        {adrese.length > 0 && (
                            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                                {adrese.map((adr) => {
                                    const isSelected = !useNewAddress && selectedAddressKey === adr.id;
                                    return (
                                        <div
                                            key={adr.id}
                                            onClick={() => selectAddress(adr)}
                                            className={`cursor-pointer rounded-xl border p-3 transition ${isSelected
                                                    ? "border-blue-600 bg-blue-50/50 ring-1 ring-blue-600"
                                                    : "border-slate-200 hover:border-slate-300 bg-white"
                                                }`}
                                        >
                                            <div className="flex items-start justify-between gap-2">
                                                <div>
                                                    <p className="text-xs font-bold text-slate-900">
                                                        {adr.recipient_name}
                                                    </p>
                                                    <p className="text-xs text-slate-600">
                                                        {adr.street} {adr.number}, {adr.postal_code}{" "}
                                                        {adr.city}
                                                    </p>
                                                </div>
                                                <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 capitalize">
                                                    {adr.address_type}
                                                </span>
                                            </div>
                                        </div>
                                    );
                                })}

                                {!useNewAddress && (
                                    <button
                                        type="button"
                                        onClick={() => setUseNewAddress(true)}
                                        className="w-full cursor-pointer rounded-xl border border-dashed border-slate-300 p-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
                                    >
                                        + Dodaj novu adresu
                                    </button>
                                )}
                            </div>
                        )}

                        {useNewAddress && !isGuest && (
                            <div className="rounded-2xl border border-blue-200 bg-slate-50/50 p-4">
                                <AddressForm
                                    cancele={() => {
                                        setUseNewAddress(false);
                                    }}
                                />
                            </div>
                        )}

                        {useNewAddress && isGuest && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                <div className="sm:col-span-2 grid grid-cols-2 gap-2">
                                    <button
                                        type="button"
                                        onClick={() => setData("address_type", "dostava")}
                                        className={`cursor-pointer rounded-lg border py-1.5 text-xs font-semibold transition ${data.address_type === "dostava"
                                                ? "border-blue-600 bg-blue-600 text-white"
                                                : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                                            }`}
                                    >
                                        Dostava
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setData("address_type", "gradiliste")}
                                        className={`cursor-pointer rounded-lg border py-1.5 text-xs font-semibold transition ${data.address_type === "gradiliste"
                                                ? "border-blue-600 bg-blue-600 text-white"
                                                : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                                            }`}
                                    >
                                        Gradilište
                                    </button>
                                </div>

                                <div className="sm:col-span-2">
                                    <input
                                        type="text"
                                        value={data.recipient_name}
                                        onChange={(e) => {
                                            setData("recipient_name", e.target.value);
                                            clearErrors("recipient_name");
                                        }}
                                        placeholder="Ime i prezime primaoca / Firma"
                                        className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                                    />
                                </div>
                                <div className="flex gap-2 sm:col-span-2">
                                    <input
                                        type="text"
                                        value={data.street}
                                        onChange={(e) => {
                                            setData("street", e.target.value);
                                            clearErrors("street");
                                        }}
                                        placeholder="Ulica"
                                        className="flex-1 min-w-0 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                                    />
                                    <input
                                        type="text"
                                        value={data.number}
                                        onChange={(e) => {
                                            setData("number", e.target.value);
                                            clearErrors("number");
                                        }}
                                        placeholder="Br."
                                        className="w-20 shrink-0 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                                    />
                                </div>
                                <input
                                    type="text"
                                    value={data.city}
                                    onChange={(e) => {
                                        setData("city", e.target.value);
                                        clearErrors("city");
                                    }}
                                    placeholder="Grad"
                                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                                />
                                <input
                                    type="text"
                                    value={data.postal_code}
                                    onChange={(e) => {
                                        setData("postal_code", e.target.value);
                                        clearErrors("postal_code");
                                    }}
                                    placeholder="Poštanski broj"
                                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                                />
                            </div>
                        )}
                    </div>
                )}

                {step === "placanje" && (
                    <div className="space-y-4">
                        <h2 className="text-base font-bold text-slate-900">
                            Način plaćanja i napomena
                        </h2>

                        <div className="grid grid-cols-2 gap-2">
                            {[
                                { id: "pouzece", label: "Pouzećem" },
                                { id: "kartica", label: "Kartica" },
                            ].map((method) => (
                                <button
                                    key={method.id}
                                    type="button"
                                    onClick={() =>
                                        setData(
                                            "payment_method",
                                            method.id as "pouzece" | "virman" | "kartica"
                                        )
                                    }
                                    className={`cursor-pointer rounded-xl border py-2 px-2 text-xs sm:text-sm font-semibold transition ${data.payment_method === method.id
                                            ? "border-blue-600 bg-blue-600 text-white"
                                            : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                                        }`}
                                >
                                    {method.label}
                                </button>
                            ))}
                        </div>

                        <textarea
                            rows={3}
                            value={data.note}
                            onChange={(e) => setData("note", e.target.value)}
                            placeholder="Napomena za dostavu (opciono)..."
                            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                        />
                    </div>
                )}
            </div>

            <div className="mt-6 border-t border-slate-100 pt-4 space-y-3">
                <div className="flex items-center justify-between">
                    <span className="text-xs sm:text-sm font-medium text-slate-500">
                        Ukupno za plaćanje
                    </span>
                    <span className="text-lg font-extrabold text-blue-600">
                        {ukupnaCena.toLocaleString("sr-RS")} RSD
                    </span>
                </div>

                <div className="flex items-center gap-2">
                    {currentStepIndex > 0 && (
                        <button
                            type="button"
                            onClick={handleBack}
                            className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
                        >
                            Nazad
                        </button>
                    )}

                    {currentStepIndex < steps.length - 1 ? (
                        <button
                            key="btn-next"
                            type="button"
                            onClick={handleNext}
                            className="flex-1 cursor-pointer rounded-xl bg-blue-600 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
                        >
                            Dalje
                        </button>
                    ) : (
                        <button
                            key="btn-submit"
                            type="submit"
                            disabled={processing || cartList.length === 0}
                            className="flex-1 cursor-pointer rounded-xl bg-blue-600 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {processing ? "Slanje..." : "Potvrdi porudžbinu"}
                        </button>
                    )}
                </div>
            </div>
        </form>
    );
};