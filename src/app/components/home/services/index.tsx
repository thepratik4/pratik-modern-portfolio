"use client";

import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";

/* ── Projects Section ────────────────────────────
   Replaces the Studiova Services hover-list section.
   Shows Finlytics and Quant Analytics as lift cards.
   ─────────────────────────────────────────────── */
function Services() {
    const [projectsData, setProjectsData] = useState<any[]>([]);
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

    useEffect(() => {
        fetch('/api/page-data')
            .then((res) => res.json())
            .then((data) => setProjectsData(data?.projectsData || []));
    }, []);

    return (
        <section id="projects" className="bg-secondary py-20 md:py-40">
            <div className="container">
                <div className="flex flex-col gap-16 md:gap-24">

                    {/* Section Header */}
                    <div className="flex flex-col xl:flex-row items-start gap-8">
                        <div className="flex items-center py-3 gap-4 md:gap-8 w-full max-w-xl">
                            <span className="bg-primary py-1.5 px-2.5 text-base font-medium rounded-full dark:text-secondary">
                                03
                            </span>
                            <div className="h-px w-16 bg-white/12" />
                            <p className="text-base font-medium text-secondary bg-white py-1.5 px-4 rounded-full">
                                Projects
                            </p>
                        </div>
                        <div className="flex flex-col gap-5">
                            <h2 className="max-w-3xl text-white">Featured Projects</h2>
                            <p className="max-w-2xl text-white/70">
                                Production-grade systems combining backend engineering,
                                Generative AI, and data-driven design.
                            </p>
                        </div>
                    </div>

                    {/* Projects Grid */}
                    <div
                        ref={ref}
                        className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8"
                    >
                        {projectsData.map((project, index) => (
                            <ProjectCard
                                key={project.id}
                                project={project}
                                index={index}
                                inView={inView}
                            />
                        ))}
                    </div>

                    {/* More on GitHub */}
                    <div className="flex justify-center">
                        <a
                            href="https://github.com/thepratik4"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex gap-4 items-center bg-primary border border-primary hover:border-white/30 hover:bg-white rounded-full transition-all duration-200 ease-in-out"
                        >
                            <span className="pl-6 text-lg font-bold text-secondary group-hover:text-secondary group-hover:translate-x-2 transform transition-transform duration-200 ease-in-out">
                                More on GitHub
                            </span>
                            <svg
                                className="py-1 group-hover:-translate-x-2 group-hover:rotate-45 transition-all duration-200 ease-in-out"
                                width="58"
                                height="58"
                                viewBox="0 0 58 58"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <g filter="url(#filter0_d_proj)">
                                    <rect x="3" y="2" width="52" height="52" rx="26" fill="white" />
                                    <path
                                        d="M24 23H34M34 23V33M34 23L24 33"
                                        stroke="#1F2A2E"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </g>
                                <defs>
                                    <filter id="filter0_d_proj" x="0" y="0" width="58" height="58" filterUnits="userSpaceOnUse">
                                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                                        <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                                        <feOffset dy="1" />
                                        <feGaussianBlur stdDeviation="1.5" />
                                        <feComposite in2="hardAlpha" operator="out" />
                                        <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0" />
                                        <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow" />
                                        <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow" result="shape" />
                                    </filter>
                                </defs>
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}

/* ── Single Project Card ─────────────────────── */
function ProjectCard({ project, index, inView }: { project: any; index: number; inView: boolean }) {
    return (
        <div
            className={`project-card bg-white/5 border border-white/10 rounded-2xl overflow-hidden flex flex-col ${inView ? `fade-in-up fade-in-up-delay-${index + 1}` : "opacity-0"}`}
        >
            {/* Project image area */}
            <div className="relative w-full h-52 bg-gradient-to-br from-secondary/80 to-secondary flex items-center justify-center overflow-hidden group">
                {/* Gradient background with project initials */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-indigo-500/20" />
                <div className="relative z-10 text-center">
                    <div className="text-5xl font-black text-primary/80 tracking-tighter">
                        {project.title.split(' ').map((w: string) => w[0]).join('')}
                    </div>
                    <p className="text-white/40 text-xs mt-2 font-mono uppercase tracking-widest">
                        {project.subtitle}
                    </p>
                </div>
                {/* Overlay link on hover */}
                <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute inset-0 backdrop-blur-sm bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300"
                >
                    <div className="flex items-center gap-2 text-white font-bold text-lg">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                        </svg>
                        View on GitHub ↗
                    </div>
                </a>
            </div>

            {/* Card body */}
            <div className="flex flex-col gap-4 p-6 flex-1">
                {/* Title + duration */}
                <div className="flex items-start justify-between gap-3">
                    <div>
                        <h3 className="text-white text-xl font-bold">{project.title}</h3>
                        <p className="text-primary text-sm font-medium">{project.subtitle}</p>
                    </div>
                    <span className="text-white/40 text-xs flex-shrink-0 mt-1">{project.duration}</span>
                </div>

                {/* Description */}
                <p className="text-white/70 text-base leading-relaxed">{project.description}</p>

                {/* Highlight bullets */}
                <ul className="flex flex-col gap-2 flex-1">
                    {project.highlights.map((point: string, i: number) => (
                        <li key={i} className="flex items-start gap-2.5">
                            <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                            <p className="text-sm text-white/60 leading-relaxed">{point}</p>
                        </li>
                    ))}
                </ul>

                {/* Tech stack + GitHub link */}
                <div className="flex flex-col gap-3 mt-auto pt-4 border-t border-white/10">
                    <div className="flex flex-wrap gap-2">
                        {project.techStack.map((tag: string, i: number) => (
                            <span
                                key={i}
                                className="skill-tag bg-white/5 border border-white/10 text-white/70 px-2.5 py-0.5 rounded-full text-xs hover:bg-primary/20 hover:border-primary/40 hover:text-white transition-all duration-150"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                    <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-primary hover:text-white text-sm font-medium transition-colors duration-200 w-fit"
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                        </svg>
                        View Repository ↗
                    </a>
                </div>
            </div>
        </div>
    );
}

export default Services;
