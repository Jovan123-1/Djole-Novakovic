import React, { useRef, useState, useEffect, useCallback } from "react";
import { router } from "@inertiajs/react";
import IconButton from "@/Components/UI/IconButton";
import { Kategorija } from "@/types/models";
import HeaderAllOptions from "./HeaderAllOptions";

interface IHeaderBottomProps {
    cate: Kategorija[];
    allOptionsOpen: boolean;
    setAllOptionsOpen: React.Dispatch<React.SetStateAction<boolean>>;
    onOpenMenu?: () => void;
}

export default function HeaderBottom({
    cate,
    allOptionsOpen,
    setAllOptionsOpen,
    onOpenMenu,
}: IHeaderBottomProps) {
    const navRef = useRef<HTMLElement>(null);
    const allOptionsWrapperRef = useRef<HTMLDivElement>(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(false);

    const checkScroll = useCallback(() => {
        const el = navRef.current;
        if (!el) return;

        setCanScrollLeft(el.scrollLeft > 4);
        setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
    }, []);

    useEffect(() => {
        checkScroll();
        window.addEventListener("resize", checkScroll);
        return () => window.removeEventListener("resize", checkScroll);
    }, [cate, checkScroll]);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            const target = e.target as Node;
            if (
                allOptionsWrapperRef.current &&
                !allOptionsWrapperRef.current.contains(target)
            ) {
                setAllOptionsOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [setAllOptionsOpen]);

    const scrollNav = (direction: "left" | "right") => {
        const el = navRef.current;
        if (!el) return;

        const offset = direction === "left" ? -280 : 280;
        el.scrollBy({ left: offset, behavior: "smooth" });
    };

    return (
        <div
            className={`relative flex w-full items-center gap-2 sm:gap-3 border-b border-slate-700/80 bg-slate-800 px-3 py-2 shadow-xs sm:px-6 lg:px-12 xl:px-[100px] 2xl:px-[140px] ${
                allOptionsOpen ? "z-50" : "z-30"
            }`}
        >
            <div ref={allOptionsWrapperRef} className="sm:relative shrink-0">
                <IconButton
                    text="SVE OPCIJE"
                    iconSrc="/images/icons/menus.png"
                    onClick={() => {
                        onOpenMenu?.();
                        setAllOptionsOpen((prev) => !prev);
                    }}
                    className={`shrink-0 rounded-lg border-none px-2.5 py-1.5 sm:px-3.5 sm:py-2 text-xs font-bold tracking-wide text-white shadow-sm transition-all duration-200 active:scale-95 ${allOptionsOpen
                        ? "bg-blue-500 ring-2 ring-blue-300/40"
                        : "bg-blue-600 hover:bg-blue-500 hover:shadow"
                        }`}
                    iconClassName="brightness-0 invert"
                />

                {allOptionsOpen && (
                    <div className="absolute left-3 right-3 top-full z-50 mt-2 sm:left-0 sm:right-auto sm:mt-2.5">
                        <HeaderAllOptions onClose={() => setAllOptionsOpen(false)} />
                    </div>
                )}
            </div>

            {cate.length > 0 && (
                <>
                    <div className="h-5 w-px shrink-0 bg-slate-700" />

                    <div className="flex min-w-0 flex-1 items-center gap-1.5">
                        {canScrollLeft && (
                            <button
                                type="button"
                                onClick={() => scrollNav("left")}
                                aria-label="Pomeri levo"
                                className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-600/80 bg-slate-700/90 text-slate-200 shadow-xs transition-all duration-200 hover:border-blue-500 hover:bg-blue-600 hover:text-white active:scale-95"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                    className="h-4 w-4"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M11.78 5.22a.75.75 0 0 1 0 1.06L8.06 10l3.72 3.72a.75.75 0 1 1-1.06 1.06l-4.25-4.25a.75.75 0 0 1 0-1.06l4.25-4.25a.75.75 0 0 1 1.06 0Z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                            </button>
                        )}

                        <nav
                            ref={navRef}
                            onScroll={checkScroll}
                            className="flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                        >
                            {cate.map((c) => (
                                <IconButton
                                    key={c.id}
                                    text={c.name}
                                    onClick={() => {
                                        setAllOptionsOpen(false);
                                        router.visit(`/${c.slug}`);
                                    }}
                                    className="shrink-0 whitespace-nowrap rounded-lg border border-transparent bg-transparent px-3 py-1.5 text-xs font-medium text-slate-200 transition-all duration-200 hover:border-slate-600/80 hover:bg-slate-700/70 hover:text-white active:scale-95"
                                />
                            ))}
                        </nav>

                        {canScrollRight && (
                            <button
                                type="button"
                                onClick={() => scrollNav("right")}
                                aria-label="Pomeri desno"
                                className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-600/80 bg-slate-700/90 text-slate-200 shadow-xs transition-all duration-200 hover:border-blue-500 hover:bg-blue-600 hover:text-white active:scale-95"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                    className="h-4 w-4"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M8.22 5.22a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L11.94 10 8.22 6.28a.75.75 0 0 1 0-1.06Z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                            </button>
                        )}
                    </div>
                </>
            )}
        </div>
    );
}