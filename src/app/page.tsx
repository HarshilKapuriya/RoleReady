"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Sparkles,
  Zap,
  Shield,
  BarChart3,
  FileText,
  Users,
  Clock,
  Check,
  ArrowRight,
  Star,
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "30-Second Generation",
    description:
      "Fill in a few fields and get a complete, professional JD in seconds — not hours.",
  },
  {
    icon: Shield,
    title: "Bias-Free Language",
    description:
      "AI trained to avoid gendered, ableist, and exclusionary language automatically.",
  },
  {
    icon: BarChart3,
    title: "ATS-Optimized",
    description:
      "Job descriptions structured with the right keywords to pass applicant tracking systems.",
  },
  {
    icon: FileText,
    title: "Export Anywhere",
    description:
      "Copy to clipboard or download as .docx. Ready for your ATS, website, or job board.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description:
      "Share and manage JDs across your entire HR team with the Team plan.",
  },
  {
    icon: Clock,
    title: "Save & Reuse",
    description:
      "Dashboard to store, edit, and revisit all your generated job descriptions.",
  },
];

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for trying it out",
    features: [
      "5 generations/month",
      "All job templates",
      "Copy to clipboard",
      "Basic support",
    ],
    cta: "Get Started Free",
    href: "/sign-up",
    popular: false,
  },
  {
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
    cta: "Start Pro Trial",
    href: "/sign-up",
    popular: true,
  },
  {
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
    cta: "Start Team Trial",
    href: "/sign-up",
    popular: false,
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[var(--color-surface)]">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-[var(--color-primary)]/10 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-[var(--color-accent)]/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "3s" }} />
        </div>

        <div className="relative max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-xs font-medium text-[var(--color-primary-light)] mb-8 animate-fade-in">
            <Sparkles className="w-3 h-3" />
            Powered by Google Gemini AI
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight mb-6 animate-slide-up">
            Write Better Job
            <br />
            Descriptions in{" "}
            <span className="gradient-text">30 Seconds</span>
          </h1>

          <p className="text-lg sm:text-xl text-[var(--color-text-muted)] max-w-2xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: "0.1s" }}>
            AI-powered, bias-free, ATS-optimized job descriptions that attract
            top talent. Stop spending hours writing — start hiring faster.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <Link
              href="/sign-up"
              className="gradient-bg text-white px-8 py-4 rounded-xl font-semibold text-lg hover:opacity-90 transition-all duration-300 hover:scale-105 flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              Start Writing Free
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="#features"
              className="glass glass-hover text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 w-full sm:w-auto text-center"
            >
              See How It Works
            </Link>
          </div>

          <div className="mt-12 flex items-center justify-center gap-6 text-sm text-[var(--color-text-muted)] animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <span className="flex items-center gap-1">
              <Check className="w-4 h-4 text-[var(--color-success)]" />
              No credit card required
            </span>
            <span className="flex items-center gap-1">
              <Check className="w-4 h-4 text-[var(--color-success)]" />
              5 free generations
            </span>
            <span className="flex items-center gap-1">
              <Check className="w-4 h-4 text-[var(--color-success)]" />
              ATS-optimized
            </span>
          </div>
        </div>

        {/* Mock UI Preview */}
        <div className="relative max-w-4xl mx-auto mt-16 animate-slide-up" style={{ animationDelay: "0.3s" }}>
          <div className="glass rounded-2xl p-6 sm:p-8 border border-[var(--color-border)]">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-3 h-3 rounded-full bg-red-400/60" />
              <div className="w-3 h-3 rounded-full bg-yellow-400/60" />
              <div className="w-3 h-3 rounded-full bg-green-400/60" />
              <span className="ml-3 text-xs text-[var(--color-text-muted)]">
                RoleReady — JD Generator
              </span>
            </div>
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 p-3 rounded-lg bg-[var(--color-surface)] border border-[var(--color-border)]">
                  <span className="text-xs text-[var(--color-text-muted)] block mb-1">
                    Job Title
                  </span>
                  <span className="text-sm text-white">
                    Senior Frontend Engineer
                  </span>
                </div>
                <div className="flex-1 p-3 rounded-lg bg-[var(--color-surface)] border border-[var(--color-border)]">
                  <span className="text-xs text-[var(--color-text-muted)] block mb-1">
                    Seniority
                  </span>
                  <span className="text-sm text-white">Senior</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {["React", "TypeScript", "Next.js", "Tailwind CSS"].map(
                  (skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-full text-xs bg-[var(--color-primary)]/20 text-[var(--color-primary-light)] border border-[var(--color-primary)]/30"
                    >
                      {skill}
                    </span>
                  )
                )}
              </div>
              <div className="gradient-bg text-white py-3 rounded-xl text-center text-sm font-medium cursor-default">
                ✨ Generate Job Description
              </div>
            </div>
          </div>
          {/* Glow effect behind card */}
          <div className="absolute -inset-4 bg-gradient-to-r from-[var(--color-primary)]/20 to-[var(--color-accent)]/20 blur-3xl -z-10 rounded-3xl" />
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Everything you need to write{" "}
              <span className="gradient-text">perfect JDs</span>
            </h2>
            <p className="text-[var(--color-text-muted)] max-w-2xl mx-auto">
              From generation to export, RoleReady handles every step of
              creating professional job descriptions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <div
                key={i}
                className="glass glass-hover p-6 rounded-2xl transition-all duration-300 group hover:translate-y-[-4px]"
              >
                <div className="w-12 h-12 gradient-bg rounded-xl flex items-center justify-center mb-4 group-hover:animate-glow transition-all">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-16 px-4 border-y border-[var(--color-border)]">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
            ))}
          </div>
          <blockquote className="text-xl sm:text-2xl font-medium text-white mb-4 italic">
            &quot;RoleReady cut our JD writing time from 2 hours to 30 seconds.
            The quality is better than what we wrote manually.&quot;
          </blockquote>
          <p className="text-[var(--color-text-muted)]">
            — Sarah Chen, Head of Talent at TechFlow
          </p>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Simple, transparent{" "}
              <span className="gradient-text">pricing</span>
            </h2>
            <p className="text-[var(--color-text-muted)] max-w-xl mx-auto">
              Start free. Upgrade when you need more. No hidden fees.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {plans.map((plan, i) => (
              <div
                key={i}
                className={`relative p-8 rounded-2xl transition-all duration-300 hover:translate-y-[-4px] ${plan.popular
                    ? "gradient-bg text-white border-2 border-transparent"
                    : "glass glass-hover"
                  }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-white text-[var(--color-primary)] rounded-full text-xs font-bold">
                    MOST POPULAR
                  </div>
                )}
                <h3 className="text-lg font-semibold mb-1">{plan.name}</h3>
                <p
                  className={`text-sm mb-4 ${plan.popular
                      ? "text-white/80"
                      : "text-[var(--color-text-muted)]"
                    }`}
                >
                  {plan.description}
                </p>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-bold">{plan.price}</span>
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
                <Link
                  href={plan.href}
                  className={`block text-center py-3 rounded-xl font-medium transition-all duration-300 ${plan.popular
                      ? "bg-white text-[var(--color-primary)] hover:bg-white/90"
                      : "gradient-bg text-white hover:opacity-90"
                    }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="glass rounded-3xl p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary)]/10 to-[var(--color-accent)]/10" />
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Ready to write better JDs?
              </h2>
              <p className="text-[var(--color-text-muted)] mb-8 max-w-md mx-auto">
                Join thousands of HR teams using AI to attract top talent
                faster.
              </p>
              <Link
                href="/sign-up"
                className="inline-flex items-center gap-2 gradient-bg text-white px-8 py-4 rounded-xl font-semibold text-lg hover:opacity-90 transition-all duration-300 hover:scale-105"
              >
                Start Writing Free
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

