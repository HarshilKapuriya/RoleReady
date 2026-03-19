"use client";

import Link from "next/link";
import { useUser, UserButton, Show } from "@clerk/nextjs";
import { useState } from "react";
import { Menu, X, Sparkles } from "lucide-react";

export default function Navbar() {
    const { user } = useUser();
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-[var(--color-border)]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center group-hover:animate-glow transition-all duration-300">
                            <Sparkles className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-lg font-bold gradient-text">RoleReady</span>
                    </Link>

                    {/* Desktop nav */}
                    <div className="hidden md:flex items-center gap-6">
                        <Link
                            href="/#features"
                            className="text-sm text-[var(--color-text-muted)] hover:text-white transition-colors"
                        >
                            Features
                        </Link>
                        <Link
                            href="/pricing"
                            className="text-sm text-[var(--color-text-muted)] hover:text-white transition-colors"
                        >
                            Pricing
                        </Link>
                        <Link
                            href="/blog"
                            className="text-sm text-[var(--color-text-muted)] hover:text-white transition-colors"
                        >
                            Blog
                        </Link>

                        <Show when="signed-out">
                            <Link
                                href="/sign-in"
                                className="text-sm text-[var(--color-text-muted)] hover:text-white transition-colors"
                            >
                                Sign In
                            </Link>
                            <Link
                                href="/sign-up"
                                className="gradient-bg text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
                            >
                                Get Started Free
                            </Link>
                        </Show>

                        <Show when="signed-in">
                            <Link
                                href="/dashboard"
                                className="text-sm text-[var(--color-text-muted)] hover:text-white transition-colors"
                            >
                                Dashboard
                            </Link>
                            <Link
                                href="/generate"
                                className="gradient-bg text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
                            >
                                Generate JD
                            </Link>
                            <UserButton
                                appearance={{
                                    elements: {
                                        avatarBox: "w-8 h-8",
                                    },
                                }}
                            />
                        </Show>
                    </div>

                    {/* Mobile hamburger */}
                    <button
                        className="md:hidden text-white"
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label="Toggle menu"
                    >
                        {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>

                {/* Mobile menu */}
                {mobileOpen && (
                    <div className="md:hidden pb-4 animate-fade-in">
                        <div className="flex flex-col gap-3">
                            <Link
                                href="/#features"
                                className="text-sm text-[var(--color-text-muted)] hover:text-white transition-colors py-2"
                                onClick={() => setMobileOpen(false)}
                            >
                                Features
                            </Link>
                            <Link
                                href="/pricing"
                                className="text-sm text-[var(--color-text-muted)] hover:text-white transition-colors py-2"
                                onClick={() => setMobileOpen(false)}
                            >
                                Pricing
                            </Link>
                            <Link
                                href="/blog"
                                className="text-sm text-[var(--color-text-muted)] hover:text-white transition-colors py-2"
                                onClick={() => setMobileOpen(false)}
                            >
                                Blog
                            </Link>
                            <Show when="signed-out">
                                <Link
                                    href="/sign-in"
                                    className="text-sm text-[var(--color-text-muted)] hover:text-white transition-colors py-2"
                                    onClick={() => setMobileOpen(false)}
                                >
                                    Sign In
                                </Link>
                                <Link
                                    href="/sign-up"
                                    className="gradient-bg text-white px-4 py-2 rounded-lg text-sm font-medium text-center"
                                    onClick={() => setMobileOpen(false)}
                                >
                                    Get Started Free
                                </Link>
                            </Show>
                            <Show when="signed-in">
                                <Link
                                    href="/dashboard"
                                    className="text-sm text-[var(--color-text-muted)] hover:text-white transition-colors py-2"
                                    onClick={() => setMobileOpen(false)}
                                >
                                    Dashboard
                                </Link>
                                <Link
                                    href="/generate"
                                    className="gradient-bg text-white px-4 py-2 rounded-lg text-sm font-medium text-center"
                                    onClick={() => setMobileOpen(false)}
                                >
                                    Generate JD
                                </Link>
                                <div className="py-2">
                                    <UserButton />
                                </div>
                            </Show>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}

