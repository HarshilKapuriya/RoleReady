import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Calendar, Clock, ArrowRight, BookOpen } from "lucide-react";

const posts = [
    {
        slug: "bad-job-descriptions-cost",
        title: "Why Bad Job Descriptions Cost You Great Candidates",
        excerpt:
            "Research shows that 60% of candidates abandon applications due to confusing or poorly written job descriptions. Learn how to stop losing top talent before they even apply.",
        category: "Recruiting Tips",
        readTime: "5 min read",
        date: "Mar 10, 2026",
        content: `
## The Hidden Cost of Bad JDs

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

AI-powered tools like RoleReady can help you avoid these common mistakes by generating bias-free, ATS-optimized job descriptions that attract diverse, qualified candidates.
    `,
    },
    {
        slug: "bias-free-job-posts",
        title: "How to Write Bias-Free Job Posts",
        excerpt:
            "Unconscious bias in job descriptions can exclude up to 50% of potential candidates. Here's a practical guide to writing truly inclusive listings.",
        category: "DEI",
        readTime: "7 min read",
        date: "Mar 5, 2026",
        content: `
## Why Bias in Job Descriptions Matters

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
- ❌ "Young and energetic team"
- ✅ "Dynamic and motivated team"

### Ability Bias
- ❌ "Must be able to stand for 8 hours"
- ✅ "Position requires extended periods at a workstation" (unless standing is truly essential)

### Cultural Bias
- ❌ "Must fit our culture" (vague, subjective)
- ✅ "Values collaboration and continuous learning"

## Practical Steps

1. **Use gender decoders** — Tools that scan for gendered language
2. **Focus on outcomes, not traits** — Describe what the person will DO, not who they should BE
3. **Separate must-haves from nice-to-haves** — Women apply when they meet 100% of qualifications; men apply at 60%
4. **Use "you" language** — It's more inclusive and engaging
5. **Have diverse reviewers** — Get feedback from people with different backgrounds

## AI Can Help

Modern AI tools are trained to detect and eliminate bias patterns that humans often miss. RoleReady automatically uses inclusive language and avoids common bias traps.
    `,
    },
    {
        slug: "ats-optimization",
        title: "ATS Optimization: What HR Teams Get Wrong",
        excerpt:
            "Your perfectly crafted job description means nothing if it doesn't pass the Applicant Tracking System. Here's what most HR teams are doing wrong.",
        category: "HR Tech",
        readTime: "6 min read",
        date: "Feb 28, 2026",
        content: `
## The ATS Problem

**75% of resumes are rejected by ATS before a human ever sees them.** But here's the thing most HR teams don't realize: the same ATS systems that filter candidates also affect how your job postings are displayed and ranked on job boards.

## Common ATS Mistakes in Job Descriptions

### 1. Fancy Formatting
Tables, images, headers in unusual formats, and special characters can confuse ATS systems. Stick to simple, clean formatting with standard headers.

### 2. Non-Standard Job Titles
- ❌ "Code Wizard" → ATS has no idea what this is
- ✅ "Senior Software Engineer" → Standard, searchable, parseable

### 3. Missing Keywords
ATS systems match job descriptions with resumes using keyword matching. If your JD doesn't include industry-standard terms, you'll miss qualified candidates whose resumes use those terms.

### 4. Acronyms Without Expansion
Always write out acronyms on first use:
- ✅ "Search Engine Optimization (SEO)"
- ❌ "SEO" (alone — some ATS might not match)

### 5. Inconsistent Structure
ATS systems expect standard sections: Overview, Responsibilities, Requirements, Benefits. Using creative section names like "Your Mission" or "The Adventure" can cause parsing errors.

## How to Optimize

1. **Use standard section headers** — Role Overview, Responsibilities, Requirements, Benefits
2. **Include job-relevant keywords naturally** — Don't keyword stuff, but ensure key skills appear
3. **Use both acronyms and full terms** — "JavaScript (JS)", "Application Programming Interface (API)"
4. **Stick to standard job titles** — Add creative titles in parentheses if needed
5. **Test your JD** — Run it through an ATS simulator before posting

## The AI Advantage

AI-powered JD writers like RoleReady are built with ATS compatibility in mind. Every generated job description uses standard formatting, includes relevant keywords naturally, and follows the structure ATS systems expect.
    `,
    },
];

export default function BlogPage() {
    return (
        <div className="min-h-screen bg-[var(--color-surface)]">
            <Navbar />

            <main className="pt-28 pb-20 px-4">
                <div className="max-w-4xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-xs font-medium text-[var(--color-primary-light)] mb-6">
                            <BookOpen className="w-3 h-3" />
                            HR Insights
                        </div>
                        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
                            The RoleReady <span className="gradient-text">Blog</span>
                        </h1>
                        <p className="text-lg text-[var(--color-text-muted)] max-w-xl mx-auto">
                            Expert insights on writing better job descriptions, reducing
                            bias, and optimizing your hiring process.
                        </p>
                    </div>

                    {/* Posts */}
                    <div className="space-y-6">
                        {posts.map((post) => (
                            <Link
                                key={post.slug}
                                href={`/blog/${post.slug}`}
                                className="block glass glass-hover rounded-2xl p-6 sm:p-8 transition-all duration-300 group hover:translate-y-[-2px]"
                            >
                                <div className="flex items-center gap-3 mb-3">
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

                                <h2 className="text-xl font-bold text-white mb-2 group-hover:gradient-text transition-all">
                                    {post.title}
                                </h2>
                                <p className="text-sm text-[var(--color-text-muted)] leading-relaxed mb-4">
                                    {post.excerpt}
                                </p>

                                <span className="flex items-center gap-1 text-sm text-[var(--color-primary)] font-medium group-hover:gap-2 transition-all">
                                    Read more
                                    <ArrowRight className="w-4 h-4" />
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

