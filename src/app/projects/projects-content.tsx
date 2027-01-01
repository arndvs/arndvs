"use client";

import { motion } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";

import { useEffect, useState } from "react";

import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { INKIND_STATS, SQL_CHECK_SUMMARY } from "@/lib/data/inkind-stats";
import { useAnimationVariants } from "@/lib/hooks/use-animation-variants";

const projects = [
    {
        id: "inkind-first-reward-journey",
        title: "First-Reward Journey",
        category: "Lifecycle Marketing / Work Sample",
        year: "2026",
        role: "Solo: journey design, data contract, Liquid, Rails",
        description:
            "A Braze first-reward journey built end to end from one missed dinner: a Snowflake data contract, Liquid that stops itself when the data is wrong, and a Rails outbox. Fictional data, not affiliated with inKind.",
        tags: ["Braze", "Liquid", "Snowflake", "Cloud Data Ingestion", "Rails", "pytest"],
        stats: [
            { value: String(INKIND_STATS.liquidTests), label: "Liquid Tests" },
            { value: String(INKIND_STATS.railsTests), label: "Rails Tests" },
            { value: SQL_CHECK_SUMMARY, label: "SQL Checks" },
        ],
        href: "/projects/inkind-first-reward-journey",
        link: "https://github.com/arndvs/inkind-first-reward-journey",
        thumbnail: "/projects/inkind-first-reward-journey/hero.jpg",
    },
    {
        id: "ctrlshft",
        title: "ctrl+shft",
        category: "AI Infrastructure / Developer Tools",
        year: "2026",
        role: "Solo Developer & Architect",
        description:
            "The infrastructure behind my engineering workflow. 50+ skills, 19 guardrail hooks, a real-time compliance HUD, and hardened secrets — all from a single dotfiles repo. Open source and in production.",
        tags: [
            "Bash",
            "TypeScript",
            "Python",
            "Node.js",
            "Docker",
            "Claude Code",
            "VS Code Copilot",
            "GitHub CLI",
        ],
        stats: [
            { value: "50+", label: "Agent Skills" },
            { value: "100%", label: "Open Source" },
            { value: "3", label: "AI Runtimes" },
        ],
        href: "/projects/ctrlshft",
        link: "https://github.com/arndvs/ctrlshft",
        thumbnail: "/projects/ctrlshft/ctrl-shft.jpg",
    },
    {
        id: "agent-session-controller",
        title: "Agent Session Controller",
        category: "AI Developer Tools / Open Source",
        year: "2026–2027",
        role: "Solo: design, testing on the deck, direction of the coding agents",
        description:
            "Side projects get forgotten while their AI chat waits for one answer or sits on an error. This open-source plugin puts every GitHub Copilot chat in VS Code on a desk controller: what it's doing, what it asked, whether it failed, how long it's been waiting, and the repo's open issues and pull requests.",
        tags: [
            "TypeScript",
            "Node.js",
            "Agent Host Protocol",
            "VS Code",
            "GitHub Copilot",
            "OpenDeck",
        ],
        stats: [
            { value: "118", label: "Automated Tests" },
            { value: "30 days", label: "Remembers a Chat" },
            { value: "100%", label: "Open Source" },
        ],
        // The write-up is the blog post. There is no separate case study page, so it is not in PROJECTS.
        href: "/blog/agent-session-controller",
        link: "https://github.com/arndvs/agent-session-controller",
        thumbnail: "/projects/agent-session-controller/card.jpg",
    },
    {
        id: "ripemetrics",
        title: "RipeMetrics",
        category: "AI / SaaS",
        year: "2017–2025",
        role: "Co-Founder, Lead Frontend & AI Engineer",
        description:
            "AI-powered customer growth platform I co-founded and led AI engineering on: a production RAG pipeline and multi-channel AI customer service across chat, SMS, email and voice, in production for 8 years.",
        tags: ["React", "Next.js", "TypeScript", "Redux RTK", "OpenAI", "Pinecone", "PostgreSQL"],
        stats: [
            { value: "8", label: "Years in Production" },
            { value: "880+", label: "Components" },
            { value: "128K+", label: "Lines of Code" },
        ],
        href: "/projects/ripemetrics",
        thumbnail: "/projects/ripemetrics/marketing-campaigns-screenshot.jpg",
    },
    {
        id: "align-san-diego-family-chiropractic",
        title: "Align San Diego Family Chiropractic",
        category: "Healthcare / Web",
        year: "2025–2026",
        role: "Full-Stack Developer",
        description:
            "A 277,000-line healthcare platform serving 5,000+ families — 5 AI integrations, 76 JSON-LD schemas, 203 programmatic pages, and a 27-template transactional email system — built solo on Next.js 16, Sanity v5, and OpenAI.",
        tags: ["Next.js 16", "React 19", "Sanity v5", "TypeScript", "OpenAI", "Schema.org"],
        stats: [
            { value: "2,200+", label: "TypeScript Files" },
            { value: "5K+", label: "Families Served" },
            { value: "76", label: "JSON-LD Schemas" },
        ],
        href: "/projects/align-san-diego-family-chiropractic",
        link: "https://alignsd.com",
        thumbnail: "/projects/alignsd/hero-webgl-shader.png",
    },
    {
        id: "mcrdse-commerce",
        title: "MCRDSE — E-Commerce & Loyalty Platform",
        category: "E-Commerce / Edge Computing",
        year: "2026 – Present",
        role: "Lead Engineer",
        description:
            "A 6-repo Cloudflare edge ecosystem for a functional-mushroom supplement brand — two storefronts, a loyalty program built for correctness under concurrency, and order reconciliation across four external systems.",
        tags: ["Astro", "Cloudflare", "D1", "Authorize.net", "ShipStation", "GoHighLevel"],
        stats: [
            { value: "6", label: "Repos" },
            { value: "1,400+", label: "Commits" },
            { value: "2", label: "Storefronts" },
        ],
        href: "/projects/mcrdse-commerce",
        link: "https://mcrdse.com",
        thumbnail: "/projects/mcrdse-commerce/mcrdse-home.jpg",
    },
    {
        id: "mcrdse-content",
        title: "MCRDSE — Content & Community Platform",
        category: "Content Operations / AI-Search",
        year: "2026 – Present",
        role: "Lead Engineer",
        description:
            "A content approval-and-shipping worker with content-hash approval locking, an educational community site with a branching archetype quiz, and a forward-looking AI-search (GEO) strategy.",
        tags: ["Cloudflare", "D1", "R2", "Astro", "Preact", "Zernio", "Linear"],
        stats: [
            { value: "250", label: "Scripts in D1" },
            { value: "56", label: "Articles" },
            { value: "7", label: "Archetypes" },
        ],
        href: "/projects/mcrdse-content",
        link: "https://mcrdsemovement.com",
        thumbnail: "/projects/mcrdse-content/movement-home.jpg",
    },
    {
        id: "push",
        title: "PUSH",
        category: "AI Video / Creative Technology",
        year: "2026",
        role: "Writer, Director & Creative Technologist",
        description:
            "A comedy short produced entirely with AI generative video — 55-shot prompt library, character consistency pipeline, 17-document production package, and a transmedia universe at riseawake.com.",
        tags: ["Sora", "Runway", "Kling", "Pika", "Seedance 2.0", "Screenwriting"],
        stats: [
            { value: "55", label: "AI Shots" },
            { value: "17", label: "Production Docs" },
            { value: "v7", label: "Screenplay" },
        ],
        href: "/projects/push",
    },
    {
        id: "rise-awake",
        title: "RISE Awake",
        category: "Creative Technology / Full-Stack Web",
        year: "2026",
        role: "Full-Stack Developer & Creative Technologist",
        description:
            "A 41-route Next.js 16 application operating as the real corporate website of a fictional company — Sanity v5, Convex, Clerk, 22 internal documents, 6 legal documents, and a 12-stage activation configurator.",
        tags: ["Next.js 16", "React 19", "Sanity v5", "Convex", "Clerk", "Tailwind v4"],
        stats: [
            { value: "41+", label: "Routes" },
            { value: "22", label: "Internal Docs" },
            { value: "6", label: "Legal Docs" },
        ],
        href: "/projects/rise-awake",
        thumbnail: "/projects/rise-awake/rise-home.jpg",
        link: "https://riseawake.com",
    },
];

export default function ProjectsContent() {
    const { containerVariants, itemVariants } = useAnimationVariants();
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const frame = requestAnimationFrame(() => setIsVisible(true));
        return () => cancelAnimationFrame(frame);
    }, []);

    return (
        <main className="min-h-screen">
            {/* Hero */}
            <section className="relative flex min-h-[60vh] items-end overflow-hidden pt-32 pb-20">
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none">
                    <span
                        className="font-display text-foreground/[0.02] text-[20vw] font-black tracking-tighter"
                        aria-hidden="true"
                        style={{
                            transform: isVisible ? "translateY(0)" : "translateY(100px)",
                            opacity: isVisible ? 1 : 0,
                            transition: "all 1.2s cubic-bezier(0.16, 1, 0.3, 1)",
                        }}
                    >
                        WORK
                    </span>
                </div>

                <div className="relative z-10 w-full">
                    <div className="site-container">
                        <div
                            style={{
                                transform: isVisible ? "translateY(0)" : "translateY(30px)",
                                opacity: isVisible ? 1 : 0,
                                transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.1s",
                            }}
                        >
                            <span className="text-signal text-sm font-medium tracking-widest uppercase">
                                Portfolio
                            </span>
                        </div>

                        <h1
                            className="font-display mt-6 max-w-4xl text-5xl leading-[0.95] font-black tracking-tight sm:text-6xl lg:text-7xl"
                            style={{
                                transform: isVisible ? "translateY(0)" : "translateY(50px)",
                                opacity: isVisible ? 1 : 0,
                                transition: "all 1s cubic-bezier(0.16, 1, 0.3, 1) 0.2s",
                            }}
                        >
                            Selected <span className="text-gradient">Work</span>
                        </h1>

                        <p
                            className="text-muted-foreground mt-8 max-w-2xl text-lg leading-relaxed lg:text-xl"
                            style={{
                                transform: isVisible ? "translateY(0)" : "translateY(30px)",
                                opacity: isVisible ? 1 : 0,
                                transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.4s",
                            }}
                        >
                            AI systems, agent infrastructure, lifecycle marketing, and full-stack
                            products. Client and open-source work first, creative projects after.
                        </p>
                    </div>
                </div>
            </section>

            {/* Projects */}
            <motion.section
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={containerVariants}
                className="border-border border-t py-24 lg:py-32"
                aria-label="All projects"
            >
                <div className="site-container">
                    <div className="space-y-8">
                        {projects.map((project, index) => (
                            <motion.div key={project.id} variants={itemVariants}>
                                <Link href={project.href} className="group block">
                                    <article className="border-border bg-card hover:border-primary/30 overflow-hidden rounded-2xl border transition-all duration-300">
                                        {project.thumbnail && (
                                            <div className="border-border overflow-hidden border-b">
                                                <Image
                                                    src={project.thumbnail}
                                                    alt={`${project.title} screenshot`}
                                                    width={1200}
                                                    height={600}
                                                    className="w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                                                />
                                            </div>
                                        )}
                                        <div className="p-8 lg:p-12">
                                            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                                                <div className="flex-1">
                                                    <div className="text-muted-foreground flex flex-wrap items-center gap-4 text-sm">
                                                        <span className="font-mono">
                                                            {String(index + 1).padStart(2, "0")}
                                                        </span>
                                                        <span>{project.category}</span>
                                                        <span className="text-border">|</span>
                                                        <span>{project.year}</span>
                                                        <span className="text-border">|</span>
                                                        <span>{project.role}</span>
                                                    </div>
                                                    <h2 className="font-display group-hover:text-signal mt-4 text-3xl font-bold tracking-tight transition-colors lg:text-4xl">
                                                        {project.title}
                                                    </h2>
                                                    <p className="text-muted-foreground mt-4 max-w-2xl leading-relaxed">
                                                        {project.description}
                                                    </p>

                                                    {/* Tags */}
                                                    <div className="mt-6 flex flex-wrap gap-2">
                                                        {project.tags.map((tag) => (
                                                            <span
                                                                key={tag}
                                                                className="border-border rounded-full border px-3 py-1 text-xs font-medium"
                                                            >
                                                                {tag}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-3 lg:pt-8">
                                                    <span className="text-muted-foreground group-hover:text-signal text-sm font-medium transition-colors">
                                                        View project
                                                    </span>
                                                    <ArrowRight className="text-muted-foreground group-hover:text-signal h-4 w-4 transition-all group-hover:translate-x-1" />
                                                </div>
                                            </div>

                                            {/* Stats */}
                                            <div className="border-border mt-8 grid grid-cols-3 gap-8 border-t pt-8">
                                                {project.stats.map((stat) => (
                                                    <div key={stat.label}>
                                                        <div className="stat-number font-sans text-2xl font-semibold lg:text-3xl">
                                                            {stat.value}
                                                        </div>
                                                        <div className="text-muted-foreground mt-1 text-xs font-medium tracking-wide uppercase">
                                                            {stat.label}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>

                                            {/* External link */}
                                            {project.link && (
                                                <div className="mt-6">
                                                    {/* A span, not an anchor: this card is already inside a link, and nested anchors break hydration. */}
                                                    <span
                                                        role="link"
                                                        tabIndex={0}
                                                        className="text-muted-foreground hover:text-signal inline-flex cursor-pointer items-center gap-2 text-sm transition-colors"
                                                        onClick={(e) => {
                                                            e.preventDefault();
                                                            e.stopPropagation();
                                                            window.open(
                                                                project.link,
                                                                "_blank",
                                                                "noopener,noreferrer",
                                                            );
                                                        }}
                                                        onKeyDown={(e) => {
                                                            if (e.key === "Enter") {
                                                                e.preventDefault();
                                                                e.stopPropagation();
                                                                window.open(
                                                                    project.link,
                                                                    "_blank",
                                                                    "noopener,noreferrer",
                                                                );
                                                            }
                                                        }}
                                                    >
                                                        <ExternalLink className="h-3 w-3" />
                                                        {project.link.replace(/^https?:\/\//, "")}
                                                    </span>
                                                </div>
                                            )}
                                        </div>
                                    </article>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </motion.section>

            {/* CTA */}
            <section className="border-border border-t py-24 lg:py-32">
                <div className="site-container">
                    <div className="max-w-3xl">
                        <h2 className="font-display text-4xl font-bold tracking-tight lg:text-5xl">
                            Interested in working <span className="text-gradient">together</span>?
                        </h2>
                        <p className="text-muted-foreground mt-6 text-lg leading-relaxed">
                            I build full-stack applications and AI-powered systems. If you have
                            something worth building, let&apos;s talk.
                        </p>
                        <div className="mt-10">
                            <Button asChild size="lg" className="group">
                                <Link href="/work-with-me">
                                    Work with me
                                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
