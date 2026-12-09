import React from "react";

interface ISearchBar {
    className?: string;
}

export default function SearchBar({ className = " " }: ISearchBar) {
    return (
        <form
            method="post"
            onSubmit={(e) => e.preventDefault()}
            className={`flex w-full max-w-xl items-center rounded-xl border border-slate-200 bg-slate-50/80 px-2.5 py-1.5 transition-all duration-200 focus-within:border-blue-600 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-100 shadow-xs ${className}`}
        >
            <input
                type="text"
                placeholder="Pretraži alate, šrafove, okove..."
                className="w-full bg-transparent text-sm text-slate-800 placeholder-slate-400 outline-none focus:outline-none border-none focus:border-none focus:ring-0 px-1"
            />
            <button
                type="submit"
                className="ml-2 flex shrink-0 cursor-pointer items-center justify-center rounded-lg bg-blue-600 p-2 text-white transition-all duration-200 hover:bg-blue-700 active:scale-95 shadow-xs focus:outline-none"
                aria-label="Pretraži"
            >
                <img
                    className="h-4 w-4 object-contain brightness-0 invert"
                    src="/images/icons/magnifying-glass.png"
                    alt="Lupa za pretragu"
                />
            </button>
        </form>
    );
}
