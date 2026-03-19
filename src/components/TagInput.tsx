"use client";

import { useState, KeyboardEvent } from "react";
import { X } from "lucide-react";

interface TagInputProps {
    tags: string[];
    onChange: (tags: string[]) => void;
    placeholder?: string;
    id?: string;
}

export default function TagInput({
    tags,
    onChange,
    placeholder = "Type and press Enter",
    id,
}: TagInputProps) {
    const [input, setInput] = useState("");

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter" && input.trim()) {
            e.preventDefault();
            if (!tags.includes(input.trim())) {
                onChange([...tags, input.trim()]);
            }
            setInput("");
        }
        if (e.key === "Backspace" && !input && tags.length) {
            onChange(tags.slice(0, -1));
        }
    };

    const removeTag = (index: number) => {
        onChange(tags.filter((_, i) => i !== index));
    };

    return (
        <div className="flex flex-wrap items-center gap-2 p-3 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] focus-within:border-[var(--color-primary)] transition-colors min-h-[48px]">
            {tags.map((tag, i) => (
                <span
                    key={i}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-[var(--color-primary)]/20 text-[var(--color-primary-light)] border border-[var(--color-primary)]/30"
                >
                    {tag}
                    <button
                        type="button"
                        onClick={() => removeTag(i)}
                        className="hover:text-white transition-colors"
                        aria-label={`Remove ${tag}`}
                    >
                        <X className="w-3 h-3" />
                    </button>
                </span>
            ))}
            <input
                id={id}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={tags.length === 0 ? placeholder : ""}
                className="flex-1 min-w-[120px] bg-transparent text-sm text-white outline-none placeholder:text-[var(--color-text-muted)]"
            />
        </div>
    );
}
