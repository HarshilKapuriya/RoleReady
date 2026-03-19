export interface GenerateJDRequest {
    jobTitle: string;
    seniority: string;
    culture: string[];
    mustHave: string[];
    niceToHave: string[];
    employmentType: string;
    wordCount: string;
}

export interface JobDescription {
    id: string;
    user_id: string;
    job_title: string;
    content: string;
    created_at: string;
}

export interface UserProfile {
    id: string;
    clerk_user_id: string;
    email: string;
    plan: "free" | "pro" | "team";
    created_at: string;
}

export interface UsageRecord {
    id: string;
    user_id: string;
    month: string;
    generation_count: number;
}

export const SENIORITY_LEVELS = [
    "Intern",
    "Junior",
    "Mid",
    "Senior",
    "Lead",
    "Head",
] as const;

export const CULTURE_OPTIONS = [
    "Fast-paced",
    "Remote-first",
    "Collaborative",
    "Data-driven",
    "Creative",
    "Diverse & Inclusive",
] as const;

export const EMPLOYMENT_TYPES = [
    "Full-time",
    "Part-time",
    "Contract",
    "Freelance",
] as const;

export const WORD_COUNT_OPTIONS = [
    { label: "Short (~300 words)", value: "300" },
    { label: "Medium (~500 words)", value: "500" },
    { label: "Long (~800 words)", value: "800" },
] as const;

export const PLANS = {
    free: { name: "Free", price: 0, generations: 5 },
    pro: { name: "Pro", price: 49, generations: -1 },
    team: { name: "Team", price: 99, generations: -1 },
} as const;
