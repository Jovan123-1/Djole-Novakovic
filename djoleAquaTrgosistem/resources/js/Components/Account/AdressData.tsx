import React, { useState } from "react";
import IconButton from "@/Components/UI/IconButton";
import { Korisnik, AdresaKorisnika } from "@/types/models";
import AddressForm from "./AddressForm";

interface AdresDataProps {
    user: Korisnik;
    adres: AdresaKorisnika[];
}

export default ({ user, adres }: AdresDataProps) => {
    const [cretaeAdress, setCretaeAdress] = useState(false);

    return (
        <div className="w-full h-full flex flex-col min-h-0">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-gradient-to-r from-slate-50 via-blue-50/40 to-slate-50 p-4 sm:p-5 mb-5 shrink-0">
                <div>
                    <div className="flex flex-wrap items-center gap-2">
                        <h1 className="text-lg sm:text-xl font-bold text-slate-900">
                            Adrese
                        </h1>
                        <span className="inline-flex items-center rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
                            {adres.length} {adres.length === 1 ? "sačuvana adresa" : "sačuvanih adresa"}
                        </span>
                    </div>
                    <p className="text-sm text-slate-500 mt-0.5">
                        Upravljajte adresama za dostavu i lokacijama gradilišta.
                    </p>
                </div>

                {!cretaeAdress && (
                    <IconButton
                        text="+ Dodaj adresu"
                        onClick={() => setCretaeAdress(true)}
                        className="cursor-pointer rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 shrink-0"
                    />
                )}
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto pr-1 space-y-4">
                {adres.length === 0 && !cretaeAdress && (
                    <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/60 p-8 text-center">
                        <p className="text-sm font-medium text-slate-600 mb-4">
                            Nemate unetu adresu. Molimo vas da unesete svoju adresu.
                        </p>
                        <div className="inline-flex">
                            <IconButton
                                text="+ Dodaj adresu"
                                onClick={() => setCretaeAdress(true)}
                                className="cursor-pointer rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
                            />
                        </div>
                    </div>
                )}

                {cretaeAdress && (
                    <div className="rounded-2xl border border-blue-200 bg-slate-50/50 p-4 sm:p-5">
                        <AddressForm
                            cancele={() => setCretaeAdress(false)}
                        />
                    </div>
                )}

                {adres.map((item) => (
                    <div
                        key={item.id}
                        className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-4 sm:p-5"
                    >
                        <AddressForm
                            adres={item}
                            cancele={() => setCretaeAdress(false)}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};