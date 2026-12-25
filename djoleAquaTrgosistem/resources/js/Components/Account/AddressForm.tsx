import { AdresaKorisnika } from "@/types/models";
import React, { useEffect, useRef, useState } from "react";
import { router, useForm } from "@inertiajs/react";

interface FormProps {
    adres?: AdresaKorisnika;
    cancele: () => void;
}

interface GooglePredlog {
    placeId: string;
    label: string;
}

const GOOGLE_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

const CYRILLIC_TO_LATIN_MAP: Record<string, string> = {
    А: "A", Б: "B", В: "V", Г: "G", Д: "D", Ђ: "Đ", Е: "E", Ж: "Ž", З: "Z", И: "I",
    Ј: "J", К: "K", Л: "L", Љ: "Lj", М: "M", Н: "N", Њ: "Nj", О: "O", П: "P", Р: "R",
    С: "S", Т: "T", Ћ: "Ć", У: "U", Ф: "F", Х: "H", Ц: "C", Ч: "Č", Џ: "Dž", Ш: "Š",
    а: "a", б: "b", в: "v", г: "g", д: "d", ђ: "đ", е: "e", ж: "ž", з: "z", и: "i",
    ј: "j", к: "k", л: "l", љ: "lj", м: "m", н: "n", њ: "nj", о: "o", п: "p", р: "r",
    с: "s", т: "t", ћ: "ć", у: "u", ф: "f", х: "h", ц: "c", ч: "č", џ: "dž", ш: "š",
};

const toLatin = (text: string): string =>
    text.replace(/[А-Яа-яЂђЈјЉљЊњЋћЏџ]/g, (char) => CYRILLIC_TO_LATIN_MAP[char] ?? char);

export default ({ adres, cancele }: FormProps) => {
    const isEdit = Boolean(adres);

    const {
        data,
        setData,
        post,
        processing,
        errors,
        clearErrors,
        recentlySuccessful,
        isDirty,
        reset,
    } = useForm({
        id: adres?.id ?? null,
        user_id: adres?.user_id ?? null,
        address_type: (adres?.address_type ?? "dostava") as "dostava" | "gradiliste",
        recipient_name: adres?.recipient_name ?? "",
        street: adres?.street ?? "",
        number: adres?.number ?? "",
        city: adres?.city ?? "",
        postal_code: adres?.postal_code ?? "",
        country: adres?.country ?? "Srbija",
        is_default: Number(adres?.is_default) === 1,
    });

    const [predlozi, setPredlozi] = useState<GooglePredlog[]>([]);
    const [prikaziPredloge, setPrikaziPredloge] = useState(false);

    const [predloziGrad, setPredloziGrad] = useState<GooglePredlog[]>([]);
    const [prikaziPredlogeGrad, setPrikaziPredlogeGrad] = useState(false);

    const [cityCenter, setCityCenter] = useState<{ latitude: number; longitude: number } | null>(null);

    const sessionTokenRef = useRef<string>(crypto.randomUUID());

    useEffect(() => {
        if (isEdit) {
            setData("is_default", Number(adres?.is_default) === 1);
        }
    }, [adres?.is_default]);

    useEffect(() => {
        const query = data.street.trim();

        if (!GOOGLE_API_KEY || query.length < 3 || !prikaziPredloge) {
            setPredlozi([]);
            return;
        }

        const timer = setTimeout(async () => {
            try {
                const inputQuery = data.city.trim()
                    ? `${query}, ${data.city.trim()}`
                    : query;

                const body: Record<string, any> = {
                    input: inputQuery,
                    includedRegionCodes: ["rs"],
                    includedPrimaryTypes: ["street_address", "route"],
                    languageCode: "sr-Latn",
                    sessionToken: sessionTokenRef.current,
                };

                if (cityCenter) {
                    body.locationBias = {
                        circle: {
                            center: cityCenter,
                            radius: 15000,
                        },
                    };
                }

                const res = await fetch("https://places.googleapis.com/v1/places:autocomplete", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "X-Goog-Api-Key": GOOGLE_API_KEY,
                    },
                    body: JSON.stringify(body),
                });

                const json = await res.json();
                const lista: GooglePredlog[] = (json.suggestions || [])
                    .filter((s: any) => s.placePrediction)
                    .map((s: any) => ({
                        placeId: s.placePrediction.placeId,
                        label: toLatin(s.placePrediction.text?.text || ""),
                    }));

                setPredlozi(lista);
            } catch {
                setPredlozi([]);
            }
        }, 350);

        return () => clearTimeout(timer);
    }, [data.street, data.city, prikaziPredloge, cityCenter]);

    useEffect(() => {
        const query = data.city.trim();

        if (!GOOGLE_API_KEY || query.length < 2 || !prikaziPredlogeGrad) {
            setPredloziGrad([]);
            return;
        }

        const timer = setTimeout(async () => {
            try {
                const res = await fetch("https://places.googleapis.com/v1/places:autocomplete", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "X-Goog-Api-Key": GOOGLE_API_KEY,
                    },
                    body: JSON.stringify({
                        input: query,
                        includedRegionCodes: ["rs"],
                        includedPrimaryTypes: ["locality", "postal_town", "administrative_area_level_3"],
                        languageCode: "sr-Latn",
                        sessionToken: sessionTokenRef.current,
                    }),
                });

                const json = await res.json();
                const lista: GooglePredlog[] = (json.suggestions || [])
                    .filter((s: any) => s.placePrediction)
                    .map((s: any) => ({
                        placeId: s.placePrediction.placeId,
                        label: toLatin(s.placePrediction.text?.text || ""),
                    }));

                setPredloziGrad(lista);
            } catch {
                setPredloziGrad([]);
            }
        }, 350);

        return () => clearTimeout(timer);
    }, [data.city, prikaziPredlogeGrad]);

    useEffect(() => {
        const zip = data.postal_code.trim();

        if (!GOOGLE_API_KEY || !/^\d{5}$/.test(zip)) {
            return;
        }

        const timer = setTimeout(async () => {
            try {
                const res = await fetch("https://places.googleapis.com/v1/places:autocomplete", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "X-Goog-Api-Key": GOOGLE_API_KEY,
                    },
                    body: JSON.stringify({
                        input: zip,
                        includedRegionCodes: ["rs"],
                        includedPrimaryTypes: ["postal_code"],
                        languageCode: "sr-Latn",
                        sessionToken: sessionTokenRef.current,
                    }),
                });

                const json = await res.json();
                const firstPlaceId = json.suggestions?.find((s: any) => s.placePrediction)?.placePrediction?.placeId;

                if (!firstPlaceId) return;

                const detailsRes = await fetch(
                    `https://places.googleapis.com/v1/places/${firstPlaceId}?languageCode=sr-Latn&sessionToken=${sessionTokenRef.current}`,
                    {
                        headers: {
                            "X-Goog-Api-Key": GOOGLE_API_KEY,
                            "X-Goog-FieldMask": "addressComponents,location",
                        },
                    }
                );

                const details = await detailsRes.json();
                const components: any[] = details.addressComponents || [];

                const getComponent = (type: string) =>
                    toLatin(components.find((c) => c.types?.includes(type))?.longText || "");

                const city =
                    getComponent("locality") ||
                    getComponent("administrative_area_level_3") ||
                    getComponent("postal_town");
                const country = getComponent("country");

                if (details.location?.latitude && details.location?.longitude) {
                    setCityCenter({
                        latitude: details.location.latitude,
                        longitude: details.location.longitude,
                    });
                }

                if (city) {
                    setData((prev) => ({
                        ...prev,
                        city,
                        country: country || prev.country,
                    }));
                    clearErrors("city", "country");
                }

                sessionTokenRef.current = crypto.randomUUID();
            } catch {
                sessionTokenRef.current = crypto.randomUUID();
            }
        }, 400);

        return () => clearTimeout(timer);
    }, [data.postal_code]);

    const handleSelectPredlog = async (predlog: GooglePredlog) => {
        setPrikaziPredloge(false);
        setPredlozi([]);

        try {
            const res = await fetch(
                `https://places.googleapis.com/v1/places/${predlog.placeId}?languageCode=sr-Latn&sessionToken=${sessionTokenRef.current}`,
                {
                    headers: {
                        "X-Goog-Api-Key": GOOGLE_API_KEY,
                        "X-Goog-FieldMask": "addressComponents,location",
                    },
                }
            );

            const json = await res.json();
            const components: any[] = json.addressComponents || [];

            const getComponent = (type: string) =>
                toLatin(components.find((c) => c.types?.includes(type))?.longText || "");

            const street = getComponent("route");
            const number = getComponent("street_number");
            const city =
                getComponent("locality") ||
                getComponent("administrative_area_level_3") ||
                getComponent("postal_town");
            const postalCode = getComponent("postal_code");
            const country = getComponent("country");

            if (json.location?.latitude && json.location?.longitude) {
                setCityCenter({
                    latitude: json.location.latitude,
                    longitude: json.location.longitude,
                });
            }

            setData((prev) => ({
                ...prev,
                street: street || prev.street,
                number: number || prev.number,
                city: city || prev.city,
                postal_code: postalCode || prev.postal_code,
                country: country || prev.country,
            }));

            clearErrors("street", "number", "city", "postal_code", "country");
            sessionTokenRef.current = crypto.randomUUID();
        } catch {
            sessionTokenRef.current = crypto.randomUUID();
        }
    };

    const handleSelectGrad = async (predlog: GooglePredlog) => {
        setPrikaziPredlogeGrad(false);
        setPredloziGrad([]);

        try {
            const res = await fetch(
                `https://places.googleapis.com/v1/places/${predlog.placeId}?languageCode=sr-Latn&sessionToken=${sessionTokenRef.current}`,
                {
                    headers: {
                        "X-Goog-Api-Key": GOOGLE_API_KEY,
                        "X-Goog-FieldMask": "addressComponents,location",
                    },
                }
            );

            const json = await res.json();
            const components: any[] = json.addressComponents || [];

            const getComponent = (type: string) =>
                toLatin(components.find((c) => c.types?.includes(type))?.longText || "");

            const city =
                getComponent("locality") ||
                getComponent("administrative_area_level_3") ||
                getComponent("postal_town") ||
                toLatin(predlog.label.split(",")[0]);
            const postalCode = getComponent("postal_code");
            const country = getComponent("country");

            if (json.location?.latitude && json.location?.longitude) {
                setCityCenter({
                    latitude: json.location.latitude,
                    longitude: json.location.longitude,
                });
            }

            setData((prev) => ({
                ...prev,
                city: city || prev.city,
                postal_code: postalCode || prev.postal_code,
                country: country || prev.country,
            }));

            clearErrors("city", "postal_code", "country");
            sessionTokenRef.current = crypto.randomUUID();
        } catch {
            sessionTokenRef.current = crypto.randomUUID();
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const url = isEdit
            ? route("settings.update.adress")
            : route("settings.store.adress");

        post(url, {
            preserveScroll: true,
            onSuccess: () => {
                if (!isEdit) {
                    reset();
                    setCityCenter(null);
                    cancele();
                }
            },
        });
    };

    const handleDelete = () => {
        if (!data.id) return;
        router.delete(route("settings.delete.adress", data.id), {
            preserveScroll: true,
        });
    };

    return (
        <form className="w-full space-y-3.5" onSubmit={handleSubmit}>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-200/80 pb-3">
                <div>
                    <h2 className="text-base font-semibold text-slate-900">
                        {isEdit ? "Izmena adrese" : "Nova adresa"}
                    </h2>
                    <p className="text-xs text-slate-500">
                        {isEdit
                            ? "Izmenite podatke za izabranu adresu isporuke ili gradilišta."
                            : "Unesite podatke za isporuku ili lokaciju gradilišta."}
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-2 sm:w-64 shrink-0">
                    <button
                        type="button"
                        onClick={() => {
                            setData("address_type", "dostava");
                            clearErrors("address_type");
                        }}
                        className={`py-1.5 px-3 rounded-lg border text-xs sm:text-sm font-medium transition cursor-pointer ${data.address_type === "dostava"
                                ? "border-blue-600 bg-blue-600 text-white"
                                : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                            }`}
                    >
                        Dostava
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setData("address_type", "gradiliste");
                            clearErrors("address_type");
                        }}
                        className={`py-1.5 px-3 rounded-lg border text-xs sm:text-sm font-medium transition cursor-pointer ${data.address_type === "gradiliste"
                                ? "border-blue-600 bg-blue-600 text-white"
                                : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                            }`}
                    >
                        Gradilište
                    </button>
                </div>
            </div>

            {recentlySuccessful && (
                <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs sm:text-sm font-medium text-emerald-700">
                    {isEdit ? "Adresa je uspešno ažurirana." : "Nova adresa je uspešno dodata."}
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                <div>
                    <label className="block text-xs sm:text-sm font-medium text-slate-700 mb-1">
                        Ime i prezime primaoca / Naziv
                    </label>
                    <input
                        type="text"
                        value={data.recipient_name}
                        onChange={(e) => {
                            setData("recipient_name", e.target.value);
                            clearErrors("recipient_name");
                        }}
                        placeholder="npr. Marko Marković ili Gradnja d.o.o."
                        className={`w-full rounded-lg border px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-1 transition ${errors.recipient_name
                                ? "border-red-400 bg-red-50/30 focus:border-red-500 focus:ring-red-500"
                                : "border-slate-200 bg-white focus:border-blue-600 focus:ring-blue-600"
                            }`}
                    />
                    {errors.recipient_name && (
                        <p className="mt-1 text-xs text-red-600">{errors.recipient_name}</p>
                    )}
                </div>

                <div className="relative">
                    <label className="block text-xs sm:text-sm font-medium text-slate-700 mb-1">
                        Ulica i broj
                    </label>
                    <div className="flex gap-2">
                        <input
                            type="text"
                            value={data.street}
                            onFocus={() => setPrikaziPredloge(true)}
                            onBlur={() => setTimeout(() => setPrikaziPredloge(false), 150)}
                            onChange={(e) => {
                                setData("street", e.target.value);
                                clearErrors("street");
                                setPrikaziPredloge(true);
                            }}
                            placeholder="npr. Kralja Petra"
                            autoComplete="off"
                            className={`flex-1 min-w-0 rounded-lg border px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-1 transition ${errors.street
                                    ? "border-red-400 bg-red-50/30 focus:border-red-500 focus:ring-red-500"
                                    : "border-slate-200 bg-white focus:border-blue-600 focus:ring-blue-600"
                                }`}
                        />
                        <input
                            type="text"
                            value={data.number}
                            onChange={(e) => {
                                setData("number", e.target.value);
                                clearErrors("number");
                            }}
                            placeholder="Br."
                            className={`w-20 shrink-0 rounded-lg border px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-1 transition ${errors.number
                                    ? "border-red-400 bg-red-50/30 focus:border-red-500 focus:ring-red-500"
                                    : "border-slate-200 bg-white focus:border-blue-600 focus:ring-blue-600"
                                }`}
                        />
                    </div>

                    {prikaziPredloge && predlozi.length > 0 && (
                        <div className="absolute left-0 right-0 top-full z-20 mt-1 rounded-xl border border-slate-200 bg-white shadow-lg overflow-hidden">
                            {predlozi.map((item) => (
                                <button
                                    key={item.placeId}
                                    type="button"
                                    onMouseDown={() => handleSelectPredlog(item)}
                                    className="w-full text-left px-3 py-2 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition border-b border-slate-100 last:border-b-0 cursor-pointer"
                                >
                                    {item.label}
                                </button>
                            ))}
                        </div>
                    )}

                    {(errors.street || errors.number) && (
                        <p className="mt-1 text-xs text-red-600">
                            {errors.street || errors.number}
                        </p>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
                <div className="relative">
                    <label className="block text-xs sm:text-sm font-medium text-slate-700 mb-1">
                        Grad
                    </label>
                    <input
                        type="text"
                        value={data.city}
                        onFocus={() => setPrikaziPredlogeGrad(true)}
                        onBlur={() => setTimeout(() => setPrikaziPredlogeGrad(false), 150)}
                        onChange={(e) => {
                            setData("city", e.target.value);
                            setCityCenter(null);
                            clearErrors("city");
                            setPrikaziPredlogeGrad(true);
                        }}
                        placeholder="npr. Kragujevac"
                        autoComplete="off"
                        className={`w-full rounded-lg border px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-1 transition ${errors.city
                                ? "border-red-400 bg-red-50/30 focus:border-red-500 focus:ring-red-500"
                                : "border-slate-200 bg-white focus:border-blue-600 focus:ring-blue-600"
                            }`}
                    />

                    {prikaziPredlogeGrad && predloziGrad.length > 0 && (
                        <div className="absolute left-0 right-0 top-full z-20 mt-1 rounded-xl border border-slate-200 bg-white shadow-lg overflow-hidden">
                            {predloziGrad.map((item) => (
                                <button
                                    key={item.placeId}
                                    type="button"
                                    onMouseDown={() => handleSelectGrad(item)}
                                    className="w-full text-left px-3 py-2 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition border-b border-slate-100 last:border-b-0 cursor-pointer"
                                >
                                    {item.label}
                                </button>
                            ))}
                        </div>
                    )}

                    {errors.city && (
                        <p className="mt-1 text-xs text-red-600">{errors.city}</p>
                    )}
                </div>

                <div>
                    <label className="block text-xs sm:text-sm font-medium text-slate-700 mb-1">
                        Poštanski broj
                    </label>
                    <input
                        type="text"
                        value={data.postal_code}
                        onChange={(e) => {
                            setData("postal_code", e.target.value);
                            clearErrors("postal_code");
                        }}
                        placeholder="npr. 34000"
                        className={`w-full rounded-lg border px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-1 transition ${errors.postal_code
                                ? "border-red-400 bg-red-50/30 focus:border-red-500 focus:ring-red-500"
                                : "border-slate-200 bg-white focus:border-blue-600 focus:ring-blue-600"
                            }`}
                    />
                    {errors.postal_code && (
                        <p className="mt-1 text-xs text-red-600">{errors.postal_code}</p>
                    )}
                </div>

                <div className="sm:col-span-2 md:col-span-1">
                    <label className="block text-xs sm:text-sm font-medium text-slate-700 mb-1">
                        Država
                    </label>
                    <input
                        type="text"
                        value={data.country}
                        onChange={(e) => {
                            setData("country", e.target.value);
                            clearErrors("country");
                        }}
                        placeholder="Srbija"
                        className={`w-full rounded-lg border px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-1 transition ${errors.country
                                ? "border-red-400 bg-red-50/30 focus:border-red-500 focus:ring-red-500"
                                : "border-slate-200 bg-white focus:border-blue-600 focus:ring-blue-600"
                            }`}
                    />
                    {errors.country && (
                        <p className="mt-1 text-xs text-red-600">{errors.country}</p>
                    )}
                </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-3 border-t border-slate-200/80">
                <div className="flex items-center gap-2">
                    <input
                        id={`is_default_${adres?.id ?? "new"}`}
                        type="checkbox"
                        checked={Boolean(data.is_default)}
                        onChange={(e) => {
                            setData("is_default", e.target.checked);
                            clearErrors("is_default");
                        }}
                        className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600 cursor-pointer"
                    />
                    <label
                        htmlFor={`is_default_${adres?.id ?? "new"}`}
                        className="text-xs sm:text-sm text-slate-700 select-none cursor-pointer"
                    >
                        Postavi kao podrazumevanu adresu
                    </label>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-2">
                    {isEdit && (
                        <button
                            type="button"
                            disabled={processing}
                            onClick={handleDelete}
                            className="w-full sm:w-auto px-4 py-2 rounded-lg border border-red-200 bg-red-50 text-sm font-medium text-red-600 hover:bg-red-100 transition cursor-pointer disabled:opacity-50"
                        >
                            Obriši
                        </button>
                    )}
                    <button
                        type="button"
                        disabled={processing}
                        onClick={() => {
                            reset();
                            setCityCenter(null);
                            clearErrors();
                            cancele();
                        }}
                        className="w-full sm:w-auto px-4 py-2 rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 transition cursor-pointer disabled:opacity-50"
                    >
                        Otkaži
                    </button>
                    <button
                        type="submit"
                        disabled={processing || (isEdit && !isDirty)}
                        className="w-full sm:w-auto px-5 py-2 rounded-lg bg-blue-600 text-sm font-medium text-white hover:bg-blue-700 transition cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {processing ? "Čuvanje..." : isEdit ? "Sačuvaj izmene" : "Dodaj adresu"}
                    </button>
                </div>
            </div>
        </form>
    );
};