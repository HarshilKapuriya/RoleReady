"use client";

import { useState } from "react";
import { X, Crown } from "lucide-react";
import Link from "next/link";

interface UpgradeModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function UpgradeModal({ isOpen, onClose }: UpgradeModalProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="relative w-full max-w-md glass rounded-2xl p-8 animate-slide-up">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-[var(--color-text-muted)] hover:text-white transition-colors"
                    aria-label="Close modal"
                >
                    <X className="w-5 h-5" />
                </button>

                <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 gradient-bg rounded-2xl flex items-center justify-center mb-4 animate-glow">
                        <Crown className="w-8 h-8 text-white" />
                    </div>

                    <h2 className="text-2xl font-bold text-white mb-2">
                        Upgrade to Pro
                    </h2>
                    <p className="text-[var(--color-text-muted)] mb-6">
                        You&apos;ve used all your free generations this month. Upgrade to Pro
                        for unlimited AI-powered job descriptions.
                    </p>

                    <div className="w-full space-y-3">
                        <Link
                            href="/pricing"
                            className="block w-full gradient-bg text-white py-3 rounded-xl font-medium text-center hover:opacity-90 transition-opacity"
                        >
                            View Plans — Starting at $49/mo
                        </Link>
                        <button
                            onClick={onClose}
                            className="block w-full text-sm text-[var(--color-text-muted)] hover:text-white transition-colors py-2"
                        >
                            Maybe later
                        </button>
                    </div>

                    <div className="mt-6 flex flex-col gap-2 text-xs text-[var(--color-text-muted)]">
                        <span>✓ Unlimited generations</span>
                        <span>✓ Priority AI processing</span>
                        <span>✓ Export to .docx</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
