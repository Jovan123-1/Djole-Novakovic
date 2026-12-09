import React from 'react';

interface IconButtonProps {
    text?: string;
    iconSrc?: string;
    onClick?: () => void;
    className?: string;
    iconClassName?: string;
    hideTextOnMobile?: boolean;
    badgeCount?: number;
    badgeClassName?: string;
    ariaLabel?: string;
}

export default function IconButton({
    text,
    iconSrc,
    onClick,
    className = "",
    iconClassName = "",
    hideTextOnMobile = false,
    badgeCount,
    badgeClassName = "bg-blue-600 text-white",
    ariaLabel,
}: IconButtonProps) {
    const hasMobileBadge = hideTextOnMobile && typeof badgeCount === "number" && badgeCount > 0;
    const mobileGap = hideTextOnMobile ? "gap-0 md:gap-2.5" : "gap-2 sm:gap-2.5";
    const mobilePadding = hideTextOnMobile ? "px-2.5 py-2 md:px-3.5 md:py-2" : "px-3 py-2 sm:px-3.5 sm:py-2";
    const baseStyles = `relative flex items-center ${mobileGap} ${mobilePadding} rounded-xl font-medium cursor-pointer transition-all duration-200 ease-in-out select-none`;

    return (
        <button
            type="button"
            aria-label={ariaLabel || text || undefined}
            className={`${baseStyles} ${className}`}
            onClick={onClick}
        >
            {iconSrc && (
                <img
                    src={iconSrc}
                    alt={text || ariaLabel || ""}
                    className={`w-4 h-4 sm:w-5 sm:h-5 object-contain shrink-0 ${iconClassName}`}
                />
            )}
            {text && (
                <span className={`${hideTextOnMobile ? "hidden md:inline" : ""} text-xs sm:text-sm`}>
                    {text}
                </span>
            )}
            {hasMobileBadge && (
                <span
                    className={`md:hidden absolute -right-1.5 -top-1.5 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[10px] font-bold leading-none shadow-xs ring-2 ring-white ${badgeClassName}`}
                >
                    {badgeCount}
                </span>
            )}
        </button>
    );
}
