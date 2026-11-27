import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import SimplifaiPage from "@/components/case-studies/simplifai/content";
import AulysPage from "@/components/case-studies/aulys/content";
import AulysCodePage from "@/components/case-studies/aulys-code/content";
import SimplifaiDesignSystemPage from "@/components/case-studies/simplifai-design-system/content";
import MedSecurePage from "@/components/case-studies/medsecure/content";
import InfosysPage from "@/components/case-studies/infosys/content";
import { NextCaseStudyHero } from "@/components/case-studies/next-case-study-hero";
import { PROJECTS } from "@/data/projects";

// Body component per slug. Title and description come from src/data/projects.ts.
const COMPONENTS: Record<string, React.ComponentType> = {
    "simplifai": SimplifaiPage,
    "aulys": AulysPage,
    "aulys-code": AulysCodePage,
    "simplifai-design-system": SimplifaiDesignSystemPage,
    "medsecure": MedSecurePage,
    "infosys": InfosysPage,
};

const findProject = (slug: string) => PROJECTS.find((p) => p.slug === slug && COMPONENTS[slug]);

// Only these slugs are routes. Without this, Next served every unknown /work/* URL
// as a soft 404 — "page could not be found" body with an HTTP 200 status, which
// search engines treat as a thin duplicate rather than a removed page.
export function generateStaticParams() {
    return PROJECTS.filter((p) => COMPONENTS[p.slug]).map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata(
    { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
    const { slug } = await params;
    const project = findProject(slug);
    if (!project) return {};
    const title = `${project.company} case study`;
    return {
        title,
        description: project.description,
        alternates: { canonical: `https://adityachinchakar.com/work/${slug}` },
        openGraph: {
            title,
            description: project.description,
            url: `https://adityachinchakar.com/work/${slug}`,
            type: "article",
        },
        twitter: {
            title,
            description: project.description,
        },
    };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    if (!findProject(slug)) {
        return notFound();
    }

    const Component = COMPONENTS[slug];

    return (
        <>
            <ScrollProgress />
            <Component />
            <NextCaseStudyHero currentSlug={slug} />
        </>
    );
}
