"use client";

import { useState } from "react";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import TagInput from "@/components/TagInput";
import SpinnerButton from "@/components/SpinnerButton";
import UpgradeModal from "@/components/UpgradeModal";
import toast from "react-hot-toast";
import {
    SENIORITY_LEVELS,
    CULTURE_OPTIONS,
    EMPLOYMENT_TYPES,
    WORD_COUNT_OPTIONS,
} from "@/lib/types";
import {
    Briefcase,
    Award,
    Heart,
    Star,
    Smile,
    FileText,
    Hash,
    Sparkles,
    ChevronRight,
    ChevronLeft,
} from "lucide-react";

const steps = [
    { title: "Role Details", icon: Briefcase },
    { title: "Culture & Type", icon: Heart },
    { title: "Skills", icon: Star },
    { title: "Preferences", icon: FileText },
];

export default function GeneratePage() {
    const { user } = useUser();
    const router = useRouter();
    const [currentStep, setCurrentStep] = useState(0);
    const [loading, setLoading] = useState(false);
    const [showUpgrade, setShowUpgrade] = useState(false);

    const [formData, setFormData] = useState({
        jobTitle: "",
        seniority: "",
        culture: [] as string[],
        mustHave: [] as string[],
        niceToHave: [] as string[],
        employmentType: "",
        wordCount: "500",
    });

    const updateField = (field: string, value: string | string[]) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const toggleCulture = (option: string) => {
        setFormData((prev) => ({
            ...prev,
            culture: prev.culture.includes(option)
                ? prev.culture.filter((c) => c !== option)
                : [...prev.culture, option],
        }));
    };

    const canGoNext = () => {
        switch (currentStep) {
            case 0:
                return formData.jobTitle.trim() && formData.seniority;
            case 1:
                return formData.culture.length > 0 && formData.employmentType;
            case 2:
                return formData.mustHave.length > 0;
            case 3:
                return true;
            default:
                return false;
        }
    };

    const handleGenerate = async () => {
        setLoading(true);
        try {
            const res = await fetch("/api/generate-jd", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (res.status === 403) {
                setShowUpgrade(true);
                setLoading(false);
                return;
            }

            if (!res.ok) {
                const errData = await res.json().catch(() => ({}));
                throw new Error(errData.error || "Generation failed");
            }

            const data = await res.json();

            // Store in sessionStorage for the output page
            sessionStorage.setItem(
                "generatedJD",
                JSON.stringify({
                    content: data.content,
                    jobTitle: formData.jobTitle,
                    formData: formData,
                })
            );

            router.push("/output");
        } catch (error: any) {
            toast.error(error.message || "Generation failed, please try again");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[var(--color-surface)]">
            <Navbar />

            <main className="max-w-3xl mx-auto px-4 pt-24 pb-16">
                {/* Progress bar */}
                <div className="mb-8">
                    <div className="flex items-center justify-between mb-4">
                        {steps.map((step, i) => (
                            <div
                                key={i}
                                className="flex items-center gap-2 cursor-pointer"
                                onClick={() => i < currentStep && setCurrentStep(i)}
                            >
                                <div
                                    className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${i <= currentStep
                                            ? "gradient-bg text-white"
                                            : "bg-[var(--color-surface-light)] text-[var(--color-text-muted)] border border-[var(--color-border)]"
                                        }`}
                                >
                                    <step.icon className="w-5 h-5" />
                                </div>
                                <span
                                    className={`text-sm font-medium hidden sm:block ${i <= currentStep
                                            ? "text-white"
                                            : "text-[var(--color-text-muted)]"
                                        }`}
                                >
                                    {step.title}
                                </span>
                                {i < steps.length - 1 && (
                                    <div
                                        className={`w-8 sm:w-16 h-0.5 mx-2 transition-colors ${i < currentStep
                                                ? "bg-[var(--color-primary)]"
                                                : "bg-[var(--color-border)]"
                                            }`}
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Form Card */}
                <div className="glass rounded-2xl p-6 sm:p-8 animate-fade-in">
                    {/* Step 1: Role Details */}
                    {currentStep === 0 && (
                        <div className="space-y-6">
                            <div>
                                <h2 className="text-2xl font-bold text-white mb-1">
                                    Role Details
                                </h2>
                                <p className="text-sm text-[var(--color-text-muted)]">
                                    Tell us about the position you&apos;re hiring for
                                </p>
                            </div>

                            <div>
                                <label
                                    htmlFor="jobTitle"
                                    className="block text-sm font-medium text-[var(--color-text-muted)] mb-2"
                                >
                                    Job Title *
                                </label>
                                <input
                                    id="jobTitle"
                                    type="text"
                                    value={formData.jobTitle}
                                    onChange={(e) => updateField("jobTitle", e.target.value)}
                                    placeholder="e.g. Senior Frontend Engineer"
                                    className="w-full p-3 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] text-white placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="seniority"
                                    className="block text-sm font-medium text-[var(--color-text-muted)] mb-2"
                                >
                                    Seniority Level *
                                </label>
                                <select
                                    id="seniority"
                                    value={formData.seniority}
                                    onChange={(e) => updateField("seniority", e.target.value)}
                                    className="w-full p-3 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] text-white focus:outline-none focus:border-[var(--color-primary)] transition-colors appearance-none cursor-pointer"
                                >
                                    <option value="" disabled>
                                        Select seniority level
                                    </option>
                                    {SENIORITY_LEVELS.map((level) => (
                                        <option key={level} value={level}>
                                            {level}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    )}

                    {/* Step 2: Culture & Type */}
                    {currentStep === 1 && (
                        <div className="space-y-6">
                            <div>
                                <h2 className="text-2xl font-bold text-white mb-1">
                                    Culture & Employment Type
                                </h2>
                                <p className="text-sm text-[var(--color-text-muted)]">
                                    Describe your company culture and employment arrangement
                                </p>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[var(--color-text-muted)] mb-3">
                                    Company Culture * (select all that apply)
                                </label>
                                <div className="flex flex-wrap gap-2">
                                    {CULTURE_OPTIONS.map((option) => (
                                        <button
                                            key={option}
                                            type="button"
                                            onClick={() => toggleCulture(option)}
                                            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${formData.culture.includes(option)
                                                    ? "gradient-bg text-white"
                                                    : "bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-primary)] hover:text-white"
                                                }`}
                                        >
                                            {option}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[var(--color-text-muted)] mb-3">
                                    Employment Type *
                                </label>
                                <div className="grid grid-cols-2 gap-3">
                                    {EMPLOYMENT_TYPES.map((type) => (
                                        <button
                                            key={type}
                                            type="button"
                                            onClick={() => updateField("employmentType", type)}
                                            className={`p-3 rounded-xl text-sm font-medium transition-all duration-300 ${formData.employmentType === type
                                                    ? "gradient-bg text-white"
                                                    : "bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-primary)] hover:text-white"
                                                }`}
                                        >
                                            {type}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Step 3: Skills */}
                    {currentStep === 2 && (
                        <div className="space-y-6">
                            <div>
                                <h2 className="text-2xl font-bold text-white mb-1">
                                    Required Skills
                                </h2>
                                <p className="text-sm text-[var(--color-text-muted)]">
                                    List the must-have and nice-to-have skills
                                </p>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[var(--color-text-muted)] mb-2">
                                    Must-Have Skills * (type and press Enter)
                                </label>
                                <TagInput
                                    tags={formData.mustHave}
                                    onChange={(tags) => updateField("mustHave", tags)}
                                    placeholder="e.g. React, TypeScript, Node.js"
                                    id="mustHaveSkills"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[var(--color-text-muted)] mb-2">
                                    Nice-to-Have Skills (type and press Enter)
                                </label>
                                <TagInput
                                    tags={formData.niceToHave}
                                    onChange={(tags) => updateField("niceToHave", tags)}
                                    placeholder="e.g. GraphQL, Docker, AWS"
                                    id="niceToHaveSkills"
                                />
                            </div>
                        </div>
                    )}

                    {/* Step 4: Preferences */}
                    {currentStep === 3 && (
                        <div className="space-y-6">
                            <div>
                                <h2 className="text-2xl font-bold text-white mb-1">
                                    Output Preferences
                                </h2>
                                <p className="text-sm text-[var(--color-text-muted)]">
                                    Customize the length of your job description
                                </p>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[var(--color-text-muted)] mb-3">
                                    Word Count Preference
                                </label>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                    {WORD_COUNT_OPTIONS.map((option) => (
                                        <button
                                            key={option.value}
                                            type="button"
                                            onClick={() => updateField("wordCount", option.value)}
                                            className={`p-4 rounded-xl text-sm font-medium transition-all duration-300 text-center ${formData.wordCount === option.value
                                                    ? "gradient-bg text-white"
                                                    : "bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-primary)] hover:text-white"
                                                }`}
                                        >
                                            {option.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Summary */}
                            <div className="p-4 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)]">
                                <h3 className="text-sm font-semibold text-white mb-3">
                                    Summary
                                </h3>
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-[var(--color-text-muted)]">
                                            Role
                                        </span>
                                        <span className="text-white">{formData.jobTitle}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-[var(--color-text-muted)]">
                                            Level
                                        </span>
                                        <span className="text-white">{formData.seniority}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-[var(--color-text-muted)]">
                                            Type
                                        </span>
                                        <span className="text-white">
                                            {formData.employmentType}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-[var(--color-text-muted)]">
                                            Culture
                                        </span>
                                        <span className="text-white text-right">
                                            {formData.culture.join(", ")}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-[var(--color-text-muted)]">
                                            Must-Have
                                        </span>
                                        <span className="text-white text-right">
                                            {formData.mustHave.join(", ")}
                                        </span>
                                    </div>
                                    {formData.niceToHave.length > 0 && (
                                        <div className="flex justify-between">
                                            <span className="text-[var(--color-text-muted)]">
                                                Nice-to-Have
                                            </span>
                                            <span className="text-white text-right">
                                                {formData.niceToHave.join(", ")}
                                            </span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Navigation */}
                    <div className="flex items-center justify-between mt-8 pt-6 border-t border-[var(--color-border)]">
                        <button
                            onClick={() => setCurrentStep((s) => s - 1)}
                            disabled={currentStep === 0}
                            className="flex items-center gap-2 text-sm text-[var(--color-text-muted)] hover:text-white transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                        >
                            <ChevronLeft className="w-4 h-4" />
                            Previous
                        </button>

                        {currentStep < steps.length - 1 ? (
                            <button
                                onClick={() => setCurrentStep((s) => s + 1)}
                                disabled={!canGoNext()}
                                className="flex items-center gap-2 gradient-bg text-white px-6 py-3 rounded-xl text-sm font-medium hover:opacity-90 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                            >
                                Next
                                <ChevronRight className="w-4 h-4" />
                            </button>
                        ) : (
                            <SpinnerButton
                                loading={loading}
                                onClick={handleGenerate}
                                className="gradient-bg text-white px-6 py-3 rounded-xl text-sm"
                            >
                                <Sparkles className="w-4 h-4" />
                                Generate JD
                            </SpinnerButton>
                        )}
                    </div>
                </div>
            </main>

            <UpgradeModal isOpen={showUpgrade} onClose={() => setShowUpgrade(false)} />
        </div>
    );
}
