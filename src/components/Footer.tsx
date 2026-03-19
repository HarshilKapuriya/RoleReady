"use client";

import Link from "next/link";
import { Sparkles } from "lucide-react";

export default function Footer() {
    return (
        <footer className="border-t border-[var(--color-border)] bg-[var(--color-surface)]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">
                                <Sparkles className="w-4 h-4 text-white" />
                            </div>
                            <span className="text-lg font-bold gradient-text">RoleReady</span>
                        </div>
                        <p className="text-sm text-[var(--color-text-muted)] max-w-md">
                            AI-powered job description writer that helps HR teams create
                            bias-free, ATS-optimized listings in seconds.
                        </p>
                    </div>

                    {/* Product */}
                    <div>
                        <h4 className="text-sm font-semibold text-white mb-4">Product</h4>
                        <ul className="space-y-2">
                            <li>
                                <Link
                                    href="/#features"
                                    className="text-sm text-[var(--color-text-muted)] hover:text-white transition-colors"
                                >
                                    Features
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/pricing"
                                    className="text-sm text-[var(--color-text-muted)] hover:text-white transition-colors"
                                >
                                    Pricing
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/blog"
                                    className="text-sm text-[var(--color-text-muted)] hover:text-white transition-colors"
                                >
                                    Blog
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="text-sm font-semibold text-white mb-4">Company</h4>
                        <ul className="space-y-2">
                            <li>
                                <span className="text-sm text-[var(--color-text-muted)]">
                                    Privacy Policy
                                </span>
                            </li>
                            <li>
                                <span className="text-sm text-[var(--color-text-muted)]">
                                    Terms of Service
                                </span>
                            </li>
                            <li>
                                <span className="text-sm text-[var(--color-text-muted)]">
                                    Contact
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-8 pt-8 border-t border-[var(--color-border)] flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-[var(--color-text-muted)]">
                        &copy; {new Date().getFullYear()} RoleReady. All rights reserved.
                    </p>
                    <p className="text-xs text-[var(--color-text-muted)]">
                        Powered by AI &middot; Built for HR teams
                    </p>
                </div>
            </div>
        </footer>
    );
}

