import React, { useState } from "react";
import { Link, router, usePage } from "@inertiajs/react";
import { PageProps } from "@inertiajs/core";
import { Korisnik } from "@/types/models";

type AdminLayoutProps = {
    title: string;
    children: React.ReactNode;
};

type SharedProps = PageProps & {
    auth: {
        user: Korisnik;
    };
};

type NavItem = {
    label: string;
    href: string;
    exact?: boolean;
    icon: React.ReactNode;
};

const iconClass = "h-4 w-4 shrink-0";

export default function AdminLayout({ title, children }: AdminLayoutProps) {
    const { auth } = usePage<SharedProps>().props;
    const user = auth.user;
    const isAdmin = user?.role === "admin";
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const path = typeof window !== "undefined" ? window.location.pathname : "";

    const initials = `${user?.first_name?.charAt(0) || ""}${user?.last_name?.charAt(0) || ""}`.toUpperCase() || "A";

    const mainNav: NavItem[] = [
        {
            label: "Pregled",
            href: "/admin",
            exact: true,
            icon: (
                <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="7" height="7" rx="1" />
                    <rect x="14" y="3" width="7" height="7" rx="1" />
                    <rect x="14" y="14" width="7" height="7" rx="1" />
                    <rect x="3" y="14" width="7" height="7" rx="1" />
                </svg>
            ),
        },
        {
            label: "Porudžbine",
            href: "/admin/porudzbine",
            icon: (
                <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                    <path d="M3 6h18" />
                    <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
            ),
        },
        {
            label: "Proizvodi",
            href: "/admin/proizvodi",
            icon: (
                <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m7.5 4.27 9 5.15" />
                    <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                    <path d="m3.3 7 8.7 5 8.7-5" />
                    <path d="M12 22V12" />
                </svg>
            ),
        },
        {
            label: "Kategorije",
            href: "/admin/kategorije",
            icon: (
                <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2 2 7l10 5 10-5-10-5Z" />
                    <path d="m2 17 10 5 10-5" />
                    <path d="m2 12 10 5 10-5" />
                </svg>
            ),
        },
        {
            label: "B2B Firme",
            href: "/admin/b2b",
            icon: (
                <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="4" y="2" width="16" height="20" rx="2" />
                    <path d="M9 22v-4h6v4" />
                    <path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01" />
                </svg>
            ),
        },
    ];

    const systemNav: NavItem[] = isAdmin
        ? [
            {
                label: "Korisnici",
                href: "/admin/korisnici",
                icon: (
                    <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                        <circle cx="9" cy="7" r="4" />
                        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                ),
            },
        ]
        : [];

    const isActive = (href: string, exact?: boolean) =>
        exact ? path === href : path.startsWith(href);

    const renderLink = (item: NavItem) => {
        const active = isActive(item.href, item.exact);
        return (
            <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150 ${active
                    ? "bg-blue-600 text-white shadow-md shadow-blue-950/40"
                    : "text-slate-300 hover:bg-slate-800/90 hover:text-white"
                    }`}
            >
                <span className={active ? "text-white" : "text-slate-400 group-hover:text-blue-400 transition-colors"}>
                    {item.icon}
                </span>
                <span className="truncate">{item.label}</span>
            </Link>
        );
    };

    return (
        <div className="min-h-screen flex bg-slate-100/90 text-slate-800 antialiased">
            {sidebarOpen && (
                <div
                    onClick={() => setSidebarOpen(false)}
                    className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-[1px] lg:hidden"
                />
            )}

            <aside
                className={`fixed max-h-full inset-y-0 left-0 z-50 w-64 shrink-0 bg-slate-900 border-r border-slate-800 text-slate-200 flex flex-col transition-transform duration-200 ease-out lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${sidebarOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"
                    }`}
            >
                {/* Brand */}
                <div className="flex h-16 shrink-0 items-center justify-between gap-2 border-b border-slate-800 px-4">
                    <Link
                        href="/admin"
                        onClick={() => setSidebarOpen(false)}
                        className="flex min-w-0 items-center gap-2.5 group"
                    >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-sm">
                            <img
                                src="/images/logo vektor.svg"
                                alt="Aqua Trgosistem"
                                className="h-full w-full object-contain"
                            />
                        </div>
                        <div className="min-w-0 leading-tight">
                            <span className="block truncate text-sm font-black tracking-tight text-white group-hover:text-blue-300 transition-colors">
                                AQUA TRGOSISTEM
                            </span>
                            <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-blue-400">
                                {isAdmin ? "Admin Panel" : "Radnik Panel"}
                            </span>
                        </div>
                    </Link>

                    <button
                        type="button"
                        onClick={() => setSidebarOpen(false)}
                        aria-label="Zatvori meni"
                        className="lg:hidden cursor-pointer rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
                    >
                        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M18 6 6 18M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
                    <div className="space-y-1">
                        <p className="px-3 pb-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                            Upravljanje
                        </p>
                        {mainNav.map(renderLink)}
                    </div>

                    {systemNav.length > 0 && (
                        <div className="space-y-1">
                            <p className="px-3 pb-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                                Sistem
                            </p>
                            {systemNav.map(renderLink)}
                        </div>
                    )}
                </nav>

                {/* Bottom Actions */}
                <div className="shrink-0 border-t border-slate-800 p-3 space-y-2 bg-slate-950/40">

                    <button
                        type="button"
                        onClick={() => router.post("/admin/logout")}
                        className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl border border-red-500/25 bg-red-500/10 px-3 py-2 text-xs font-semibold text-red-300 transition-colors hover:bg-red-500/20 hover:text-red-200"
                    >
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                            <polyline points="16 17 21 12 16 7" />
                            <line x1="21" x2="9" y1="12" y2="12" />
                        </svg>
                        <span>Odjavi se</span>
                    </button>
                </div>
            </aside>

            <div className="flex flex-1 flex-col min-w-0">
                <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-slate-200/90 bg-white/95 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
                    <div className="flex items-center gap-3 min-w-0">
                        <button
                            type="button"
                            onClick={() => setSidebarOpen(true)}
                            aria-label="Otvori meni"
                            className="lg:hidden cursor-pointer rounded-xl border border-slate-200 bg-slate-50 p-2 text-slate-700 hover:bg-slate-100"
                        >
                            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                <path d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                        <div className="min-w-0">
                            <h1 className="truncate text-lg sm:text-xl font-extrabold tracking-tight text-slate-900">
                                {title}
                            </h1>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                        <div className="hidden sm:block text-right">
                            <p className="text-sm font-bold text-slate-800 leading-tight">
                                {user?.first_name} {user?.last_name}
                            </p>
                            <p className="text-xs text-slate-500">{user?.email}</p>
                        </div>

                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-xs font-bold text-white shadow-sm">
                            {initials}
                        </div>

                        <span
                            className={`rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide ${isAdmin
                                ? "bg-blue-50 text-blue-700 border border-blue-200"
                                : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                }`}
                        >
                            {isAdmin ? "Admin" : "Radnik"}
                        </span>
                    </div>
                </header>

                <main className="h-dvh max-h-dvh flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 lg:p-8">
                    <div className="mx-auto w-full max-w-[1440px]">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
