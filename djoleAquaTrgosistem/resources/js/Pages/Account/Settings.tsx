import React, { useEffect, useState } from "react";
import Header from "@/Layouts/Header";
import { router, usePage } from "@inertiajs/react";
import { PageProps } from "@/types";
import Footer from "@/Layouts/Footer";
import DefaultData from "@/Components/Account/DefaultData";
import AdressData from "@/Components/Account/AdressData";
import DeleteAcc from "@/Components/Account/DeleteAcc";
import CompanyData from "@/Components/Account/CompanyData";
import OrdersData from "@/Components/Account/OrdersData";
import WishlistData from "@/Components/Account/WishlistData";
import PasswordData from "@/Components/Account/PasswordData";
import NotificationsData from "@/Components/Account/NotificationsData";
import {
    Korisnik,
    AdresaKorisnika,
    PodaciOFirmi,
    Porudzbina,
    IWishItem,
    PodesavanjaObavestenja,
} from "@/types/models";

export type { AdresaKorisnika } from "@/types/models";

type SettingsProps = PageProps & {
    auth: {
        user: Korisnik;
    };
    adresa: AdresaKorisnika[];
    firma: PodaciOFirmi | null;
    porudzbine: Porudzbina[];
    wish: IWishItem[];
    obavestenja: PodesavanjaObavestenja;
};

type ActiveTab =
    | 'osnovni'
    | 'adrese'
    | 'firma'
    | 'zelje'
    | 'porudzbine'
    | 'lozinka'
    | 'obavestenja'
    | 'brisanje';

const VALID_TABS: ActiveTab[] = [
    'osnovni',
    'adrese',
    'firma',
    'zelje',
    'porudzbine',
    'lozinka',
    'obavestenja',
    'brisanje',
];

export default () => {
    const { auth, adresa, firma, porudzbine = [], wish = [], obavestenja } = usePage<SettingsProps>().props;
    const isPravnoLice = auth.user.user_type === 'pravno_lice';

    const getInitialTab = (): ActiveTab => {
        const params = new URLSearchParams(window.location.search);
        const tab = params.get('tab') as ActiveTab | null;

        if (tab && VALID_TABS.includes(tab)) {
            if (tab === 'firma' && !isPravnoLice) {
                return 'osnovni';
            }
            return tab;
        }

        return 'osnovni';
    };

    const [activeTab, setActiveTab] = useState<ActiveTab>(getInitialTab);

    const handleTabChange = (tab: ActiveTab) => {
        if (tab === activeTab) return;
        setActiveTab(tab);
        const url = new URL(window.location.href);
        url.searchParams.set('tab', tab);
        window.history.pushState({ tab }, '', url.toString());
    };

    useEffect(() => {
        const handlePopState = () => {
            setActiveTab(getInitialTab());
        };

        window.addEventListener('popstate', handlePopState);
        return () => window.removeEventListener('popstate', handlePopState);
    }, [isPravnoLice]);

    const menuItems: { id: ActiveTab; label: string }[] = [
        { id: 'osnovni', label: 'Osnovni podaci' },
        { id: 'adrese', label: 'Adrese za dostavu' },
        { id: 'firma', label: 'Podaci o firmi' },
        { id: 'porudzbine', label: 'Porudžbine' },
        { id: 'zelje', label: 'Lista želja' },
        { id: 'lozinka', label: 'Resetovanje lozinke' },
        { id: 'obavestenja', label: 'Obaveštenja' },
        { id: 'brisanje', label: 'Brisanje naloga' },
    ];

    const handleBack = () => {
        if (window.history.length > 1) {
            window.history.back();
        } else {
            router.visit('/');
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
            <Header />

            <div className="w-full bg-white border-b border-slate-200">
                <div className="w-full px-3 sm:px-6 lg:px-12 xl:px-[100px] 2xl:px-[140px] py-3.5 flex flex-wrap items-center gap-3 sm:gap-4">
                    <button
                        type="button"
                        onClick={handleBack}
                        className="cursor-pointer rounded-xl border border-blue-600 bg-blue-600 px-3 py-1.5 text-xs font-medium text-white shadow-sm transition-colors duration-200 hover:bg-blue-700 hover:shadow-md sm:text-sm"
                    >
                        Nazad
                    </button>
                    <h2 className="text-lg font-bold text-gray-800 sm:text-xl">
                        Settings
                    </h2>
                </div>
            </div>

            <div className="w-full px-3 sm:px-6 lg:px-12 xl:px-[100px] 2xl:px-[140px] pt-5 pb-10">
                <div className="flex flex-col lg:flex-row gap-6 items-stretch lg:h-[670px]">
                    <div className="w-full lg:w-72 shrink-0 bg-white rounded-2xl border border-slate-200 p-3 sm:p-4 flex lg:flex-col gap-1.5 overflow-x-auto lg:h-full">
                        {menuItems.map((item) => {
                            const isActive = activeTab === item.id;
                            const isDanger = item.id === 'brisanje';
                            const isHidden = item.id === 'firma' && !isPravnoLice;

                            return (
                                <div
                                    key={item.id}
                                    onClick={() => !isHidden && handleTabChange(item.id)}
                                    className={`${isHidden ? 'hidden' : 'shrink-0 lg:shrink rounded-xl px-3 py-2.5 cursor-pointer transition-colors'} ${isActive
                                        ? isDanger
                                            ? 'bg-red-600 text-white'
                                            : 'bg-blue-600 text-white'
                                        : isDanger
                                            ? 'text-red-600 hover:bg-red-50'
                                            : 'text-slate-700 hover:bg-slate-100'
                                        }`}
                                >
                                    <div className="pointer-events-none text-sm font-semibold">
                                        {item.label}
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="w-full flex-1 bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 lg:h-full flex flex-col overflow-hidden">
                        {activeTab === 'osnovni' && (
                            <DefaultData
                                user={auth.user}
                            />
                        )}

                        {activeTab === 'adrese' && (
                            <AdressData
                                user={auth.user}
                                adres={adresa}
                            />
                        )}

                        {activeTab === 'firma' && isPravnoLice && (
                            <CompanyData
                                user={auth.user}
                                firma={firma}
                            />
                        )}

                        {activeTab === 'porudzbine' && (
                            <OrdersData
                                orders={porudzbine}
                            />
                        )}

                        {activeTab === 'zelje' && (
                            <WishlistData
                                wishList={wish}
                            />
                        )}

                        {activeTab === 'lozinka' && (
                            <PasswordData />
                        )}

                        {activeTab === 'obavestenja' && (
                            <NotificationsData
                                user={auth.user}
                                preferences={obavestenja}
                            />
                        )}

                        {activeTab === 'brisanje' && (
                            <DeleteAcc></DeleteAcc>
                        )}
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};