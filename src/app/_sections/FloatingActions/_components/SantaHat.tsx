import type { CSSProperties } from "react";

interface SantaHatProps {
    style?: CSSProperties;
}

export default function SantaHat({ style }: SantaHatProps) {
    return (
        <svg viewBox="0 0 64 48" aria-hidden="true" style={style}>
            {/* Cone, with its tip flopping over to the right */}
            <path d="M9 36C11 19 21 5 35 5c11 0 18 8 20 21-5-6-9-8-13-8 4 5 7 11 8 18Z" fill="#c8102e" />
            {/* Fold shadow */}
            <path d="M42 18c4 5 7 11 8 18h-7c0-8-3-14-9-19 3-1 6 0 8 1Z" fill="#8f0a20" />
            {/* Pompom */}
            <circle cx="55" cy="28" r="6" fill="#ffffff" />
            {/* Fur brim */}
            <rect x="4" y="32" width="51" height="13" rx="6.5" fill="#ffffff" />
            <path d="M11 41.5c9 1.6 28 1.6 37 0" fill="none" stroke="#d5d9e0" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
    );
}
