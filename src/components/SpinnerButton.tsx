"use client";

import { Loader2 } from "lucide-react";

interface SpinnerButtonProps {
    loading: boolean;
    children: React.ReactNode;
    onClick?: () => void;
    type?: "button" | "submit";
    className?: string;
    disabled?: boolean;
}

export default function SpinnerButton({
    loading,
    children,
    onClick,
    type = "button",
    className = "",
    disabled = false,
}: SpinnerButtonProps) {
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={loading || disabled}
            className={`relative inline-flex items-center justify-center gap-2 font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
        >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            {children}
        </button>
    );
}
