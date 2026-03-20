"use client";

import { useState } from "react";
import { useUser } from "@clerk/nextjs";
import SpinnerButton from "@/components/SpinnerButton";
import toast from "react-hot-toast";
import { Check } from "lucide-react";
import Link from "next/link";

const plans = [
    {
        key: "free",
        name: "Free",
        price: "$0",
        period: "forever",
        description: "Perfect for trying it out",
        features: [
            "50 generations per month",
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

export default function PricingGrid() {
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {plans.map((plan) => (
                <div
                    key={plan.key}
                    className={`relative p-8 rounded-2xl transition-all duration-300 hover:translate-y-[-4px] ${
                        plan.popular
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
                        className={`text-sm mb-6 ${
                            plan.popular
                                ? "text-white/80"
                                : "text-[var(--color-text-muted)]"
                        }`}
                    >
                        {plan.description}
                    </p>

                    <div className="flex items-baseline gap-1 mb-8">
                        <span className="text-5xl font-bold">{plan.price}</span>
                        <span
                            className={`text-sm ${
                                plan.popular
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
                                    className={`w-4 h-4 flex-shrink-0 ${
                                        plan.popular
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
                            className={`block text-center py-3 rounded-xl font-medium transition-all duration-300 ${
                                plan.popular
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
                            className={`w-full py-3 rounded-xl text-sm ${
                                plan.popular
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
    );
}
