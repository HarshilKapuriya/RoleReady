import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import type { Metadata } from "next";

const posts: Record<
    string,
    {
        title: string;
        excerpt: string;
        category: string;
        readTime: string;
        date: string;
        content: string;
    }
> = {
    "bad-job-descriptions-cost": {
        title: "Why Bad Job Descriptions Cost You Great Candidates",
        excerpt:
            "Research shows that 60% of candidates abandon applications due to confusing or poorly written job descriptions.",
        category: "Recruiting Tips",
        readTime: "5 min read",
        date: "Mar 10, 2026",
        content: `## The Hidden Cost of Bad JDs

Every year, companies lose thousands of qualified candidates because of poorly written job descriptions. According to LinkedIn's 2025 Talent Trends report, **60% of candidates have abandoned an application** because the job description was confusing, too long, or filled with jargon.

## The Top 5 JD Mistakes

### 1. Unrealistic Requirements
Asking for 10 years of experience in a technology that's only existed for 5 years isn't just unrealistic — it's a red flag that tells candidates your company doesn't understand the role.

### 2. Gendered Language
Words like "rockstar," "ninja," and "aggressive" have been shown to discourage women and non-binary candidates from applying. Studies show that gender-neutral job descriptions receive **42% more applications**.

### 3. Wall of Text
Job descriptions over 700 words see a **significant drop-off** in completion rates. Keep it concise, scannable, and focused on what matters.

### 4. Missing Salary Information
In 2026, salary transparency isn't optional. Listings with salary ranges get **75% more applications** than those without.

### 5. No Company Culture Info
Candidates want to know what it's like to work at your company. Include 2-3 sentences about your team culture, work style, and values.

## The Solution

AI-powered tools like RoleReady can help you avoid these common mistakes by generating bias-free, ATS-optimized job descriptions that attract diverse, qualified candidates.`,
    },
    "bias-free-job-posts": {
        title: "How to Write Bias-Free Job Posts",
        excerpt:
            "Unconscious bias in job descriptions can exclude up to 50% of potential candidates.",
        category: "DEI",
        readTime: "7 min read",
        date: "Mar 5, 2026",
        content: `## Why Bias in Job Descriptions Matters

Unconscious bias in job descriptions isn't just a diversity problem — it's a business problem. Companies with diverse teams are **35% more likely to outperform** their competitors. Yet many job descriptions unintentionally exclude qualified candidates.

## Types of Bias to Watch For

### Gendered Language
- ❌ "He will manage a team of engineers"
- ✅ "You will manage a team of engineers"
- ❌ "Looking for a strong, aggressive leader"
- ✅ "Looking for a decisive, results-oriented leader"

### Age Bias
- ❌ "Digital native" (excludes older workers)
- ✅ "Proficient with digital tools and platforms"

### Ability Bias
- ❌ "Must be able to stand for 8 hours"
- ✅ "Position requires extended periods at a workstation"

### Cultural Bias
- ❌ "Must fit our culture" (vague, subjective)
- ✅ "Values collaboration and continuous learning"

## Practical Steps

1. **Use gender decoders** — Tools that scan for gendered language
2. **Focus on outcomes, not traits** — Describe what the person will DO
3. **Separate must-haves from nice-to-haves** — Women apply at 100% match; men at 60%
4. **Use "you" language** — More inclusive and engaging
5. **Have diverse reviewers** — Get feedback from different perspectives

## AI Can Help

Modern AI tools are trained to detect and eliminate bias patterns that humans often miss. RoleReady automatically uses inclusive language and avoids common bias traps.`,
    },
    "ats-optimization": {
        title: "ATS Optimization: What HR Teams Get Wrong",
        excerpt:
            "Your perfectly crafted job description means nothing if it doesn't pass the Applicant Tracking System.",
        category: "HR Tech",
        readTime: "6 min read",
        date: "Feb 28, 2026",
        content: `## The ATS Problem

**75% of resumes are rejected by ATS before a human ever sees them.** But here's the thing most HR teams don't realize: the same ATS systems that filter candidates also affect how your job postings are displayed and ranked on job boards.

## Common ATS Mistakes in Job Descriptions

### 1. Fancy Formatting
Tables, images, and special characters can confuse ATS systems. Stick to simple, clean formatting.

### 2. Non-Standard Job Titles
- ❌ "Code Wizard" → ATS has no idea what this is
- ✅ "Senior Software Engineer" → Standard, searchable

### 3. Missing Keywords
ATS systems match using keyword matching. If your JD doesn't include industry-standard terms, you'll miss qualified candidates.

### 4. Acronyms Without Expansion
Always write out acronyms on first use:
- ✅ "Search Engine Optimization (SEO)"
- ❌ "SEO" alone

### 5. Inconsistent Structure
ATS systems expect: Overview, Responsibilities, Requirements, Benefits.

## How to Optimize

1. **Use standard section headers**
2. **Include job-relevant keywords naturally**
3. **Use both acronyms and full terms**
4. **Stick to standard job titles**
5. **Test your JD** through an ATS simulator

## The AI Advantage

AI-powered JD writers like RoleReady are built with ATS compatibility in mind. Every generated job description uses proper formatting and relevant keywords.`,
    },
};

type Props = {
    params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const post = posts[slug];
    if (!post) return { title: "Post Not Found" };

    return {
        title: `${post.title} — RoleReady Blog`,
        description: post.excerpt,
    };
}

export default async function BlogPostPage({ params }: Props) {
    const { slug } = await params;
    const post = posts[slug];

    if (!post) {
        notFound();
    }

    // Simple markdown-to-HTML conversion
    const htmlContent = post.content
        .replace(/^### (.*$)/gm, '<h3 class="text-lg font-semibold text-white mt-6 mb-2">$1</h3>')
        .replace(/^## (.*$)/gm, '<h2 class="text-2xl font-bold text-white mt-8 mb-4">$1</h2>')
        .replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>')
        .replace(/^- (.*$)/gm, '<li class="ml-4 text-[var(--color-text-muted)] mb-1">• $1</li>')
        .replace(
            /^(\d+)\. \*\*(.*?)\*\* — (.*$)/gm,
            '<li class="ml-4 text-[var(--color-text-muted)] mb-1"><strong class="text-white">$2</strong> — $3</li>'
        )
        .replace(/\n\n/g, '<br /><br />')
        .replace(/\n/g, '<br />');

    return (
        <div className="min-h-screen bg-[var(--color-surface)]">
            <Navbar />

            <main className="pt-28 pb-20 px-4">
                <article className="max-w-3xl mx-auto">
                    <Link
                        href="/blog"
                        className="flex items-center gap-1 text-sm text-[var(--color-text-muted)] hover:text-white transition-colors mb-8"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Blog
                    </Link>

                    <div className="flex items-center gap-3 mb-4">
                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--color-primary)]/20 text-[var(--color-primary-light)]">
                            {post.category}
                        </span>
                        <span className="flex items-center gap-1 text-xs text-[var(--color-text-muted)]">
                            <Clock className="w-3 h-3" />
                            {post.readTime}
                        </span>
                        <span className="flex items-center gap-1 text-xs text-[var(--color-text-muted)]">
                            <Calendar className="w-3 h-3" />
                            {post.date}
                        </span>
                    </div>

                    <h1 className="text-3xl sm:text-4xl font-bold text-white mb-8">
                        {post.title}
                    </h1>

                    <div
                        className="prose prose-invert max-w-none text-[var(--color-text-muted)] leading-relaxed"
                        dangerouslySetInnerHTML={{ __html: htmlContent }}
                    />

                    {/* CTA */}
                    <div className="mt-12 glass rounded-2xl p-8 text-center">
                        <h3 className="text-xl font-bold text-white mb-2">
                            Write better JDs with AI
                        </h3>
                        <p className="text-[var(--color-text-muted)] mb-4">
                            RoleReady generates bias-free, ATS-optimized job descriptions in
                            30 seconds.
                        </p>
                        <Link
                            href="/sign-up"
                            className="inline-block gradient-bg text-white px-6 py-3 rounded-xl font-medium hover:opacity-90 transition-all"
                        >
                            Try RoleReady Free
                        </Link>
                    </div>
                </article>
            </main>

            <Footer />
        </div>
    );
}
