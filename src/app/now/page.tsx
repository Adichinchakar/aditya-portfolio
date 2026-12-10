import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin, Briefcase, Rocket, BookOpen } from "lucide-react";
import { EMAIL } from "@/data/site";

export const metadata: Metadata = {
    title: "Now",
    description: "What I'm focused on right now. Currently in Pune, India. Building Aulys and studying for the IAAP CPACC.",
    alternates: { canonical: "/now" },
    openGraph: {
        title: "What I'm doing now | Aditya Chinchakar",
        description: "What I'm focused on right now. Currently in Pune, India. Building Aulys and studying for the IAAP CPACC.",
        url: "/now",
    },
};

export default function NowPage() {
    return (
        <div className="bg-zinc-50 min-h-screen">
            <section className="container mx-auto max-w-3xl px-6 pt-20 pb-24">
                <div className="mb-12">
                    <h1 className="text-4xl md:text-5xl font-medium tracking-tighter text-zinc-900 mb-4">
                        What I&apos;m doing <span className="text-zinc-500">now.</span>
                    </h1>
                    <p className="text-base text-zinc-500 leading-relaxed">
                        This is a <a href="https://nownownow.com/about" target="_blank" rel="noopener noreferrer" className="text-zinc-900 hover:underline font-medium">now page<span className="sr-only"> (opens in new tab)</span></a>. 
                        It outlines what my current focuses are at this moment in my life.
                        <br />
                        <span className="text-xs font-mono text-zinc-500 mt-2 block">Last updated: June 2026</span>
                    </p>
                </div>

                <div className="space-y-16">
                    {/* Location */}
                    <div className="relative pl-8 md:pl-0">
                        <div className="md:hidden absolute left-0 top-1.5 w-1.5 h-1.5 rounded-full bg-zinc-300" />
                        <div className="flex items-start gap-4">
                            <div className="hidden md:flex mt-1 p-2 bg-white rounded-lg border border-zinc-200 shadow-sm">
                                <MapPin strokeWidth={1.5} className="w-4.5 h-4.5 text-zinc-600" />
                            </div>
                            <div>
                                <h2 className="text-lg font-medium text-zinc-900 mb-2">Location</h2>
                                <p className="text-zinc-600 leading-relaxed">
                                    I am currently based in <strong className="text-zinc-900 font-semibold">Pune, India</strong>.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Career */}
                    <div className="relative pl-8 md:pl-0">
                        <div className="md:hidden absolute left-0 top-1.5 w-1.5 h-1.5 rounded-full bg-zinc-300" />
                        <div className="flex items-start gap-4">
                            <div className="hidden md:flex mt-1 p-2 bg-white rounded-lg border border-zinc-200 shadow-sm">
                                <Briefcase strokeWidth={1.5} className="w-4.5 h-4.5 text-zinc-600" />
                            </div>
                            <div>
                                <h2 className="text-lg font-medium text-zinc-900 mb-2">Career focus</h2>
                                <p className="text-zinc-600 leading-relaxed mb-4">
                                                                    I am a Senior Product Designer at Infosys, working on GenAI tooling for education. Alongside that I am studying for the IAAP CPACC certification — formalising the accessibility work I have been doing in practice through Aulys and the WCAG 2.2 tooling I build.
                                                                </p>
                                <p className="text-zinc-600 leading-relaxed">The work that interests me most: AI-native products, developer tools and technical B2B SaaS.</p>
                            </div>
                        </div>
                    </div>

                    {/* Building */}
                    <div className="relative pl-8 md:pl-0">
                        <div className="md:hidden absolute left-0 top-1.5 w-1.5 h-1.5 rounded-full bg-zinc-300" />
                        <div className="flex items-start gap-4">
                            <div className="hidden md:flex mt-1 p-2 bg-zinc-100 rounded-lg border border-zinc-200 shadow-sm">
                                <Rocket strokeWidth={1.5} className="w-4.5 h-4.5 text-zinc-600" />
                            </div>
                            <div>
                                <h2 className="text-lg font-medium text-zinc-900 mb-2">What I&apos;m building</h2>
                                <p className="text-zinc-600 leading-relaxed">
                                    Alongside that, I am building the <strong className="text-zinc-900">Aulys Accessibility Ecosystem</strong> — an end-to-end accessibility operating system for product teams. 
                                    I've already shipped the core suite, which includes the <Link href="https://aulys-app.vercel.app" target="_blank" rel="noopener noreferrer" className="font-semibold text-zinc-600 hover:underline">WCAG 2.2 Figma Plugin<span className="sr-only"> (opens in new tab)</span></Link>, 
                                    a Web Scanner SaaS, a 27-page Team Dashboard, and a REST API powered by Llama 3.1. Right now, I'm scaling these active products while mapping out the upcoming Developer CLI and Browser Extension.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Reading / Exploring */}
                    <div className="relative pl-8 md:pl-0">
                        <div className="md:hidden absolute left-0 top-1.5 w-1.5 h-1.5 rounded-full bg-zinc-300" />
                        <div className="flex items-start gap-4">
                            <div className="hidden md:flex mt-1 p-2 bg-white rounded-lg border border-zinc-200 shadow-sm">
                                <BookOpen strokeWidth={1.5} className="w-4.5 h-4.5 text-zinc-600" />
                            </div>
                            <div>
                                <h2 className="text-lg font-medium text-zinc-900 mb-2">Exploring & Learning</h2>
                                <p className="text-zinc-600 leading-relaxed mb-4">
                                    When I&apos;m not pushing pixels or writing code, I am diving deep into the intersection of AI and accessibility. 
                                    I am currently exploring new Generative UI patterns and figuring out how interfaces can dynamically adapt to a user's specific motor or visual needs in real-time.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer CTA */}
                <div className="mt-20 pt-10 border-t border-zinc-200">
                    <div className="bg-white rounded-2xl border border-zinc-200 p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
                        <div>
                            <h3 className="text-zinc-900 font-medium mb-1">Say hello</h3>
                            <p className="text-sm text-zinc-500">Questions about anything on this page, or accessibility tooling in general.</p>
                        </div>
                        <a 
                            href={`mailto:${EMAIL}`} 
                            className="inline-flex items-center gap-2 px-6 py-2.5 bg-zinc-900 text-white text-sm font-semibold rounded-lg hover:bg-zinc-800 transition-colors w-full sm:w-auto justify-center"
                        >
                            Get in touch <ArrowUpRight strokeWidth={1.5} className="w-4 h-4" />
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
