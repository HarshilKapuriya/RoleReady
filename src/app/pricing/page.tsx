"use client";

import { useState } from "react";
import { useUser } from "@clerk/nextjs";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SpinnerButton from "@/components/SpinnerButton";
import toast from "react-hot-toast";
import { Check, Sparkles } from "lucide-react";
import Link from "next/link";

const plans = [
    {
        key: "free",
        name: "Free",
        price: "$0",
        period: "forever",
        description: "Perfect for trying it out",
        features: [
            "5 generations per month",
            "All job templates",
            "Copy to clipboard",
            "Basic support",
        ],
        cta: "Get Started Free",
        popular: false,
    },
    {
        key: "pro",
        name: "Pro",
        price: "$49",
        period: "/month",
        description: "For hiring managers & recruiters",
        features: [
            "Unlimited generations",
            "Export to .docx",
            "Save to dashboard",
            "Priority AI processing",
            "Edit & regenerate",
            "Email support",
        ],
        cta: "Upgrade to Pro",
        popular: true,
    },
    {
        key: "team",
        name: "Team",
        price: "$99",
        period: "/month",
        description: "For HR teams & agencies",
        features: [
            "Everything in Pro",
            "5 team members",
            "Shared JD library",
            "Brand templates",
            "Analytics dashboard",
            "Priority support",
        ],
        cta: "Upgrade to Team",
        popular: false,
    },
];

export default function PricingPage() {
    const { user, isSignedIn } = useUser();
    const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

    const handleUpgrade = async (planKey: string) => {
        if (!isSignedIn) {
            window.location.href = "/sign-up";
            return;
        }

        if (planKey === "free") return;

        setLoadingPlan(planKey);
        try {
            const res = await fetch("/api/create-checkout-session", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ plan: planKey }),
            });

            const data = await res.json();

            if (data.url) {
                window.location.href = data.url;
            } else {
                toast.error(data.error || "Failed to create checkout session");
            }
        } catch {
            toast.error("Something went wrong");
        } finally {
            setLoadingPlan(null);
        }
    };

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
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                        {plans.map((plan) => (
                            <div
                                key={plan.key}
                                className={`relative p-8 rounded-2xl transition-all duration-300 hover:translate-y-[-4px] ${plan.popular
                                        ? "gradient-bg text-white border-2 border-transparent animate-glow"
                                        : "glass glass-hover"
                                    }`}
                            >
                                {plan.popular && (
                                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-white text-[var(--color-primary)] rounded-full text-xs font-bold">
                                        MOST POPULAR
                                    </div>
                                )}

                                <h3 className="text-xl font-bold mb-1">{plan.name}</h3>
                                <p
                                    className={`text-sm mb-6 ${plan.popular
                                            ? "text-white/80"
                                            : "text-[var(--color-text-muted)]"
                                        }`}
                                >
                                    {plan.description}
                                </p>

                                <div className="flex items-baseline gap-1 mb-8">
                                    <span className="text-5xl font-bold">{plan.price}</span>
                                    <span
                                        className={`text-sm ${plan.popular
                                                ? "text-white/70"
                                                : "text-[var(--color-text-muted)]"
                                            }`}
                                    >
                                        {plan.period}
                                    </span>
                                </div>

                                <ul className="space-y-3 mb-8">
                                    {plan.features.map((feature, j) => (
                                        <li key={j} className="flex items-center gap-2 text-sm">
                                            <Check
                                                className={`w-4 h-4 flex-shrink-0 ${plan.popular
                                                        ? "text-white"
                                                        : "text-[var(--color-success)]"
                                                    }`}
                                            />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                {plan.key === "free" ? (
                                    <Link
                                        href="/sign-up"
                                        className={`block text-center py-3 rounded-xl font-medium transition-all duration-300 ${plan.popular
                                                ? "bg-white text-[var(--color-primary)] hover:bg-white/90"
                                                : "gradient-bg text-white hover:opacity-90"
                                            }`}
                                    >
                                        {plan.cta}
                                    </Link>
                                ) : (
                                    <SpinnerButton
                                        loading={loadingPlan === plan.key}
                                        onClick={() => handleUpgrade(plan.key)}
                                        className={`w-full py-3 rounded-xl text-sm ${plan.popular
                                                ? "bg-white text-[var(--color-primary)] hover:bg-white/90"
                                                : "gradient-bg text-white hover:opacity-90"
                                            }`}
                                    >
                                        {plan.cta}
                                    </SpinnerButton>
                                )}
                            </div>
                        ))}
                    </div>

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
                                    a: "We offer a 14-day money-back guarantee. If you're not satisfied, contact us for a full refund.",
                                },
                                {
                                    q: "Is the AI really bias-free?",
                                    a: "Our AI is trained to avoid gendered, ableist, and exclusionary language. Each JD is checked for inclusivity before generation.",
                                },
                            ].map((faq, i) => (
                                <details
                                    key={i}
                                    className="glass rounded-xl p-5 group cursor-pointer"
                                >
                                    <summary className="text-sm font-medium text-white list-none flex items-center justify-between">
                                        {faq.q}
                                        <span className="text-[var(--color-text-muted)] group-open:rotate-180 transition-transform">
                                            ▾
                                        </span>
                                    </summary>
                                    <p className="text-sm text-[var(--color-text-muted)] mt-3 leading-relaxed">
                                        {faq.a}
                                    </p>
                                </details>
                            ))}
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
