"use client";

import { useState, useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import toast from "react-hot-toast";
import {
    Plus,
    Copy,
    Trash2,
    FileText,
    Calendar,
    Zap,
    Crown,
    Loader2,
    Search,
} from "lucide-react";
import type { JobDescription } from "@/lib/types";

export default function DashboardPage() {
    const { user } = useUser();
    const [jds, setJds] = useState<JobDescription[]>([]);
    const [loading, setLoading] = useState(true);
    const [deletingId, setDeletingId] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [usageCount, setUsageCount] = useState(0);
    const [userPlan, setUserPlan] = useState<string>("free");

    useEffect(() => {
        if (user) {
            fetchJDs();
            fetchUsage();
        }
    }, [user]);

    const fetchJDs = async () => {
        try {
            const res = await fetch(`/api/get-jds?userId=${user?.id}`);
            const data = await res.json();
            if (data.jds) setJds(data.jds);
        } catch {
            toast.error("Failed to load job descriptions");
        } finally {
            setLoading(false);
        }
    };

    const fetchUsage = async () => {
        try {
            const res = await fetch(`/api/get-usage?userId=${user?.id}`);
            const data = await res.json();
            setUsageCount(data.count || 0);
            setUserPlan(data.plan || "free");
        } catch {
            // Silently fail
        }
    };

    const handleCopy = (content: string) => {
        const cleanContent = content
            .replace(/\*\*/g, "")
            .replace(/##/g, "")
            .replace(/\*/g, "•");
        navigator.clipboard.writeText(cleanContent);
        toast.success("Copied to clipboard!");
    };

    const handleDelete = async (id: string) => {
        setDeletingId(id);
        try {
            const res = await fetch(`/api/delete-jd`, {
                method: "DELETE",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id }),
            });
            if (res.ok) {
                setJds(jds.filter((jd) => jd.id !== id));
                toast.success("Job description deleted");
            } else {
                toast.error("Failed to delete");
            }
        } catch {
            toast.error("Failed to delete");
        } finally {
            setDeletingId(null);
        }
    };

    const filteredJDs = jds.filter((jd) =>
        jd.job_title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const maxGenerations = userPlan === "free" ? 50 : -1;

    return (
        <div className="min-h-screen bg-[var(--color-surface)]">
            <Navbar />

            <main className="max-w-6xl mx-auto px-4 pt-24 pb-16">
                {/* Header */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-white mb-1">Dashboard</h1>
                        <p className="text-[var(--color-text-muted)]">
                            Welcome back, {user?.firstName || "there"}
                        </p>
                    </div>
                    <Link
                        href="/generate"
                        className="gradient-bg text-white px-6 py-3 rounded-xl font-medium flex items-center gap-2 hover:opacity-90 transition-all duration-300 hover:scale-105"
                    >
                        <Plus className="w-4 h-4" />
                        Generate New JD
                    </Link>
                </div>

                {/* Stats Bar */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                    <div className="glass rounded-2xl p-5 flex items-center gap-4">
                        <div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center">
                            <FileText className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-white">{jds.length}</p>
                            <p className="text-xs text-[var(--color-text-muted)]">
                                Total JDs
                            </p>
                        </div>
                    </div>

                    <div className="glass rounded-2xl p-5 flex items-center gap-4">
                        <div className="w-10 h-10 bg-[var(--color-success)]/20 rounded-xl flex items-center justify-center">
                            <Zap className="w-5 h-5 text-[var(--color-success)]" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-white">
                                {maxGenerations === -1
                                    ? "∞"
                                    : `${usageCount}/${maxGenerations}`}
                            </p>
                            <p className="text-xs text-[var(--color-text-muted)]">
                                {maxGenerations === -1
                                    ? "Unlimited generations"
                                    : "Free generations used"}
                            </p>
                        </div>
                    </div>

                    <div className="glass rounded-2xl p-5 flex items-center gap-4">
                        <div className="w-10 h-10 bg-[var(--color-primary)]/20 rounded-xl flex items-center justify-center">
                            <Crown className="w-5 h-5 text-[var(--color-primary)]" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-white capitalize">
                                {userPlan}
                            </p>
                            <p className="text-xs text-[var(--color-text-muted)]">
                                Current plan
                                {userPlan === "free" && (
                                    <Link
                                        href="/pricing"
                                        className="text-[var(--color-primary)] ml-1 hover:underline"
                                    >
                                        Upgrade
                                    </Link>
                                )}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Search */}
                <div className="relative mb-6">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-text-muted)]" />
                    <input
                        type="text"
                        placeholder="Search job descriptions..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-11 pr-4 py-3 rounded-xl bg-[var(--color-surface-light)] border border-[var(--color-border)] text-white placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                    />
                </div>

                {/* JD List */}
                {loading ? (
                    <div className="flex items-center justify-center py-24">
                        <Loader2 className="w-8 h-8 text-[var(--color-primary)] animate-spin" />
                    </div>
                ) : filteredJDs.length === 0 ? (
                    <div className="text-center py-24">
                        <FileText className="w-16 h-16 text-[var(--color-border)] mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-white mb-2">
                            {searchQuery
                                ? "No matching job descriptions"
                                : "No job descriptions yet"}
                        </h3>
                        <p className="text-[var(--color-text-muted)] mb-6">
                            {searchQuery
                                ? "Try a different search term"
                                : "Generate your first job description to get started"}
                        </p>
                        {!searchQuery && (
                            <Link
                                href="/generate"
                                className="inline-flex items-center gap-2 gradient-bg text-white px-6 py-3 rounded-xl font-medium hover:opacity-90 transition-all"
                            >
                                <Plus className="w-4 h-4" />
                                Generate Your First JD
                            </Link>
                        )}
                    </div>
                ) : (
                    <div className="grid gap-4">
                        {filteredJDs.map((jd) => (
                            <div
                                key={jd.id}
                                className="glass glass-hover rounded-2xl p-6 transition-all duration-300 group"
                            >
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                    <div className="flex-1 min-w-0">
                                        <h3 className="text-lg font-semibold text-white truncate">
                                            {jd.job_title}
                                        </h3>
                                        <div className="flex items-center gap-3 mt-1">
                                            <span className="flex items-center gap-1 text-xs text-[var(--color-text-muted)]">
                                                <Calendar className="w-3 h-3" />
                                                {new Date(jd.created_at).toLocaleDateString("en-US", {
                                                    month: "short",
                                                    day: "numeric",
                                                    year: "numeric",
                                                })}
                                            </span>
                                            <span className="text-xs text-[var(--color-text-muted)]">
                                                {jd.content.split(/\s+/).length} words
                                            </span>
                                        </div>
                                        <p className="text-sm text-[var(--color-text-muted)] mt-2 line-clamp-2">
                                            {jd.content.replace(/\*\*/g, "").substring(0, 200)}...
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-2 shrink-0">
                                        <Link
                                            href={`/output?id=${jd.id}`}
                                            className="px-4 py-2 rounded-lg text-sm font-medium glass glass-hover text-white transition-all"
                                        >
                                            View
                                        </Link>
                                        <button
                                            onClick={() => handleCopy(jd.content)}
                                            className="p-2 rounded-lg glass glass-hover text-[var(--color-text-muted)] hover:text-white transition-all"
                                            title="Copy to clipboard"
                                        >
                                            <Copy className="w-4 h-4" />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(jd.id)}
                                            disabled={deletingId === jd.id}
                                            className="p-2 rounded-lg glass text-[var(--color-text-muted)] hover:text-[var(--color-error)] hover:border-[var(--color-error)]/30 transition-all disabled:opacity-50"
                                            title="Delete"
                                        >
                                            {deletingId === jd.id ? (
                                                <Loader2 className="w-4 h-4 animate-spin" />
                                            ) : (
                                                <Trash2 className="w-4 h-4" />
                                            )}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}
