"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PricingGrid from "@/components/PricingGrid";
import { Sparkles } from "lucide-react";

export default function PricingPage() {
    return (
        <div className="min-h-screen bg-[var(--color-surface)]">
            <Navbar />

            <main className="pt-28 pb-20 px-4">
                <div className="max-w-6xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-xs font-medium text-[var(--color-primary-light)] mb-6">
                            <Sparkles className="w-3 h-3" />
                            Simple Pricing
                        </div>
                        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
                            Choose your <span className="gradient-text">plan</span>
                        </h1>
                        <p className="text-lg text-[var(--color-text-muted)] max-w-xl mx-auto">
                            Start free, upgrade anytime. No hidden fees, cancel anytime.
                        </p>
                    </div>

                    {/* Plans Grid */}
                    <PricingGrid />

                    {/* FAQ */}
                    <div className="mt-20 max-w-2xl mx-auto">
                        <h2 className="text-2xl font-bold text-white text-center mb-8">
                            Frequently Asked Questions
                        </h2>
                        <div className="space-y-4">
                            {[
                                {
                                    q: "Can I upgrade or downgrade anytime?",
                                    a: "Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately.",
                                },
                                {
                                    q: "What happens to my JDs if I downgrade?",
                                    a: "Your saved job descriptions remain accessible. You just won't be able to generate new ones beyond the free tier limit.",
                                },
                                {
                                    q: "Do you offer refunds?",
                                    a: "We offer a 14-day money-back guarantee if you're not satisfied with the generated job descriptions.",
                                },
                                {
                                    q: "Can I use the JDs anywhere?",
                                    a: "Absolutely. Once generated, you own the job description and can post it to any job board, your website, or ATS.",
                                },
                            ].map((faq, i) => (
                                <div
                                    key={i}
                                    className="glass p-6 rounded-2xl border border-[var(--color-border)]"
                                >
                                    <h4 className="text-white font-medium mb-2">{faq.q}</h4>
                                    <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
                                        {faq.a}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
