import React from "react";

interface ISearchBar {
    className?: string;
}

export default function SearchBar({ className = " " }: ISearchBar) {
    return (
        <form
            method="post"
            className={`${className} flex w-full max-w-xl items-center rounded-lg border-2 border-gray-300 bg-gray-150 px-2 py-1.5 transition-colors duration-200 focus-within:border-gray-600 focus-within:ring-0 focus-within:outline-none`}
        >
            <input
                type="text"
                placeholder="Pretraži alate, šrafove, okove..."
                className="w-full bg-transparent text-sm text-slate-800 placeholder-gray-400 outline-none focus:outline-none border-none focus:border-none focus:ring-0"
            />
            <button
                type="submit"
                className="ml-2 flex shrink-0 cursor-pointer items-center justify-center rounded-md bg-blue-700 p-2 transition-colors hover:bg-blue-800 focus:outline-none"
                aria-label="Pretraži"
            >
                <img
                    className="h-5 w-5 object-contain brightness-0 invert"
                    src="/images/icons/magnifying-glass.png"
                    alt="Lupa za pretragu"
                />
            </button>
        </form>
    );
}