import React from 'react';

interface IconButtonProps {
    text: string;
    iconSrc: string;
    onClick?: () => void;
}

export default function IconButton({ text, iconSrc, onClick }: IconButtonProps) {
    const baseStyles = "flex items-center gap-3 px-4 py-2 rounded-lg font-medium cursor-pointer shadow-md bg-transparent hover:bg-gray-300 transition-colors duration-250 ease-in";

    return (
        <button className={baseStyles} onClick={onClick}>
            <img src={iconSrc} alt={text} className="w-5 h-5 object-contain" />
            <span>{text}</span>
        </button>
    );
}