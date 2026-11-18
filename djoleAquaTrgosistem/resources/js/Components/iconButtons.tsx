import Reacrt from 'react';

interface IconsButtonProps {
    text: string;
    iconSrc: string;
    onClick?: () => void;
}

export default function IconButton({ text, iconSrc, onClick }: IconsButtonProps) { }