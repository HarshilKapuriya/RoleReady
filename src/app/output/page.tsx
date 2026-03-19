"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import { useUser } from "@clerk/nextjs";
import { useRouter, useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import SpinnerButton from "@/components/SpinnerButton";
import toast from "react-hot-toast";
import {
    Copy,
    Download,
    RefreshCw,
    Save,
    ArrowLeft,
    CheckCircle,
    FileText,
    Loader2,
} from "lucide-react";

function OutputContent() {
    const { user } = useUser();
    const router = useRouter();
    const searchParams = useSearchParams();
    const contentRef = useRef<HTMLDivElement>(null);

    const [content, setContent] = useState("");
    const [jobTitle, setJobTitle] = useState("");
    const [formData, setFormData] = useState<Record<string, unknown> | null>(null);
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);
    const [regenerating, setRegenerating] = useState(false);
    const [downloading, setDownloading] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const id = searchParams.get("id");

        if (id) {
            // Load from API (viewing a saved JD)
            fetch(`/api/get-jds?userId=${user?.id}`)
                .then((res) => res.json())
                .then((data) => {
                    const jd = data.jds?.find(
                        (j: { id: string }) => j.id === id
                    );
                    if (jd) {
                        setContent(jd.content);
                        setJobTitle(jd.job_title);
                        setSaved(true);
                    }
                })
                .finally(() => setLoading(false));
        } else {
            // Load from sessionStorage (fresh generation)
            const stored = sessionStorage.getItem("generatedJD");
            if (stored) {
                const parsed = JSON.parse(stored);
                setContent(parsed.content);
                setJobTitle(parsed.jobTitle);
                setFormData(parsed.formData);
            }
            setLoading(false);
        }
    }, [searchParams, user?.id]);

    const handleCopy = () => {
        const cleanContent = content
            .replace(/\*\*/g, "")
            .replace(/##\s?/g, "")
            .replace(/\*/g, "•");
        navigator.clipboard.writeText(cleanContent);
        toast.success("Copied to clipboard!");
    };

    const handleSave = async () => {
        if (!user) return;
        setSaving(true);
        try {
            const res = await fetch("/api/save-jd", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    userId: user.id,
                    jobTitle,
                    content: contentRef.current?.innerText || content,
                }),
            });
            if (res.ok) {
                setSaved(true);
                toast.success("Saved to dashboard!");
            } else {
                toast.error("Failed to save");
            }
        } catch {
            toast.error("Failed to save");
        } finally {
            setSaving(false);
        }
    };

    const handleRegenerate = async () => {
        if (!formData) {
            toast.error("Please go back and fill in the form again");
            return;
        }
        setRegenerating(true);
        try {
            const res = await fetch("/api/generate-jd", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });
            if (!res.ok) throw new Error("Regeneration failed");
            const data = await res.json();
            setContent(data.content);
            setSaved(false);
            toast.success("Regenerated successfully!");
        } catch {
            toast.error("Generation failed, please try again");
        } finally {
            setRegenerating(false);
        }
    };

    const handleDownloadDocx = async () => {
        setDownloading(true);
        try {
            const { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType } =
                await import("docx");

            const textContent = contentRef.current?.innerText || content;
            const lines = textContent.split("\n").filter((l) => l.trim());

            const children: (typeof Paragraph.prototype)[] = [];

            // Company header
            children.push(
                new Paragraph({
                    children: [
                        new TextRun({
                            text: "[Your Company Name]",
                            bold: true,
                            size: 28,
                            color: "6C63FF",
                        }),
                    ],
                    alignment: AlignmentType.CENTER,
                    spacing: { after: 200 },
                })
            );

            // Job title
            children.push(
                new Paragraph({
                    text: jobTitle,
                    heading: HeadingLevel.HEADING_1,
                    spacing: { after: 200 },
                })
            );

            for (const line of lines) {
                const trimmed = line.trim();

                if (
                    trimmed.startsWith("**") &&
                    trimmed.endsWith("**") &&
                    !trimmed.startsWith("**•")
                ) {
                    // Section heading
                    children.push(
                        new Paragraph({
                            text: trimmed.replace(/\*\*/g, ""),
                            heading: HeadingLevel.HEADING_2,
                            spacing: { before: 200, after: 100 },
                        })
                    );
                } else if (
                    trimmed.startsWith("- ") ||
                    trimmed.startsWith("• ") ||
                    trimmed.startsWith("* ")
                ) {
                    // Bullet point
                    children.push(
                        new Paragraph({
                            text: trimmed.replace(/^[-•*]\s*/, ""),
                            bullet: { level: 0 },
                            spacing: { after: 60 },
                        })
                    );
                } else if (trimmed) {
                    children.push(
                        new Paragraph({
                            children: [new TextRun({ text: trimmed })],
                            spacing: { after: 100 },
                        })
                    );
                }
            }

            const doc = new Document({
                sections: [{ children }],
            });

            const blob = await Packer.toBlob(doc);
            const { saveAs } = await import("file-saver");
            saveAs(
                blob,
                `${jobTitle.replace(/\s+/g, "_")}_JD.docx`
            );
            toast.success("Downloaded as .docx!");
        } catch {
            toast.error("Download failed");
        } finally {
            setDownloading(false);
        }
    };

    const formatContent = (text: string) => {
        return text
            .replace(
                /\*\*(.*?)\*\*/g,
                '<strong class="text-white font-semibold">$1</strong>'
            )
            .replace(/^- /gm, "• ")
            .replace(/\n/g, "<br />");
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-[var(--color-surface)] flex items-center justify-center">
                <Loader2 className="w-8 h-8 text-[var(--color-primary)] animate-spin" />
            </div>
        );
    }

    if (!content) {
        return (
            <div className="min-h-screen bg-[var(--color-surface)]">
                <Navbar />
                <main className="max-w-3xl mx-auto px-4 pt-24 pb-16 text-center">
                    <FileText className="w-16 h-16 text-[var(--color-border)] mx-auto mb-4" />
                    <h2 className="text-2xl font-bold text-white mb-2">
                        No job description found
                    </h2>
                    <p className="text-[var(--color-text-muted)] mb-6">
                        Generate a new JD or view one from your dashboard.
                    </p>
                    <button
                        onClick={() => router.push("/generate")}
                        className="gradient-bg text-white px-6 py-3 rounded-xl font-medium hover:opacity-90 transition-all"
                    >
                        Generate New JD
                    </button>
                </main>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[var(--color-surface)]">
            <Navbar />

            <main className="max-w-4xl mx-auto px-4 pt-24 pb-16">
                {/* Header */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                    <div>
                        <button
                            onClick={() => router.back()}
                            className="flex items-center gap-1 text-sm text-[var(--color-text-muted)] hover:text-white transition-colors mb-2"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Back
                        </button>
                        <h1 className="text-2xl font-bold text-white">{jobTitle}</h1>
                    </div>

                    {saved && (
                        <span className="flex items-center gap-1 text-sm text-[var(--color-success)]">
                            <CheckCircle className="w-4 h-4" />
                            Saved to dashboard
                        </span>
                    )}
                </div>

                {/* Action Bar */}
                <div className="flex flex-wrap items-center gap-3 mb-6">
                    <button
                        onClick={handleCopy}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium glass glass-hover text-white transition-all"
                    >
                        <Copy className="w-4 h-4" />
                        Copy
                    </button>

                    <SpinnerButton
                        loading={regenerating}
                        onClick={handleRegenerate}
                        className="px-4 py-2.5 rounded-xl text-sm glass glass-hover text-white"
                    >
                        <RefreshCw className="w-4 h-4" />
                        Regenerate
                    </SpinnerButton>

                    <SpinnerButton
                        loading={downloading}
                        onClick={handleDownloadDocx}
                        className="px-4 py-2.5 rounded-xl text-sm glass glass-hover text-white"
                    >
                        <Download className="w-4 h-4" />
                        Download .docx
                    </SpinnerButton>

                    {!saved && (
                        <SpinnerButton
                            loading={saving}
                            onClick={handleSave}
                            className="px-4 py-2.5 rounded-xl text-sm gradient-bg text-white"
                        >
                            <Save className="w-4 h-4" />
                            Save to Dashboard
                        </SpinnerButton>
                    )}
                </div>

                {/* Content (editable) */}
                <div className="glass rounded-2xl p-6 sm:p-8">
                    <p className="text-xs text-[var(--color-text-muted)] mb-4 flex items-center gap-1">
                        <FileText className="w-3 h-3" />
                        Click to edit in place
                    </p>
                    <div
                        ref={contentRef}
                        contentEditable
                        suppressContentEditableWarning
                        className="prose prose-invert max-w-none text-[var(--color-text)] leading-relaxed focus:outline-none [&_strong]:text-white [&_strong]:font-semibold min-h-[300px]"
                        dangerouslySetInnerHTML={{ __html: formatContent(content) }}
                    />
                </div>
            </main>
        </div>
    );
}

export default function OutputPage() {
    return (
        <Suspense
            fallback={
                <div className="min-h-screen bg-[var(--color-surface)] flex items-center justify-center">
                    <Loader2 className="w-8 h-8 text-[var(--color-primary)] animate-spin" />
                </div>
            }
        >
            <OutputContent />
        </Suspense>
    );
}
