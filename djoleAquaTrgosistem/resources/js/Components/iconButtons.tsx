import React from 'react';

interface IconButtonProps {
    text?: string;
    iconSrc?: string;
    onClick?: () => void;
    className?: string;
    iconClassName?: string;
}

export default function IconButton({ text, iconSrc, onClick, className = "", iconClassName = "" }: IconButtonProps) {
    const baseStyles = "flex items-center gap-2.5 px-3.5 py-2 rounded-xl font-medium cursor-pointer transition-all duration-200 ease-in-out select-none";

    return (
        <button type="button" className={`${baseStyles} ${className}`} onClick={onClick}>
            {iconSrc && (<img src={iconSrc} alt={text} className={`w-4 h-4 sm:w-5 sm:h-5 object-contain ${iconClassName}`} />)}
            {text && <span className="text-sm">{text}</span>}
        </button>
    );
}
