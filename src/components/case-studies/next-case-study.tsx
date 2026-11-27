import { PROJECTS } from "@/data/projects";

// Derived from src/data/projects.ts so every case-study slug is always in the
// "Up next" cycle (a missing slug used to crash NextCaseStudyHero).
export const CASE_STUDIES = PROJECTS.map((p) => ({
    slug: p.slug,
    title: p.company,
    description: p.description,
    conceptual: p.conceptual,
}));
