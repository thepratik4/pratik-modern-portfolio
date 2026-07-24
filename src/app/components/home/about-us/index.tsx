"use client";

import { useInView } from "react-intersection-observer";

/* ── About Me Section ────────────────────────────
   Replaces the Studiova "Why choose us" section
   with Pratik's personal professional summary.
   ─────────────────────────────────────────────── */
function Aboutus() {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

    return (
        <section id="about" className="py-20 md:py-40 dark:bg-darkblack">
            <div className="container">
                <div ref={ref} className="flex flex-col 2xl:flex-row gap-10 2xl:gap-20">

                    {/* Left — Section badge + heading */}
                    <div className={`flex flex-col gap-5 2xl:gap-7 w-full 2xl:max-w-2xl ${inView ? "fade-in-up" : "opacity-0"}`}>
                        <div className="flex items-center gap-4 md:gap-8">
                            <span className="bg-primary py-1.5 px-2.5 text-base font-medium rounded-full dark:text-secondary">
                                —
                            </span>
                            <div className="h-px w-16 bg-secondary/12 dark:bg-white/12" />
                            <p className="text-base font-medium text-white bg-secondary dark:bg-white/10 py-1.5 px-4 rounded-full">
                                About me
                            </p>
                        </div>

                        <div className="flex flex-col gap-5 2xl:gap-7">
                            <h2 className="2xl:max-w-3xl text-secondary dark:text-white">
                                Hi, I&apos;m Pratik Bagul
                            </h2>
                            <p className="2xl:max-w-lg text-secondary/70 dark:text-white/70">
                                Software Development Engineer with 1+ years of experience building
                                scalable backend services, REST APIs, and AI-powered CI/CD automation
                                pipelines. I&apos;m passionate about Generative AI, DevOps automation,
                                and building reliable, maintainable systems in Agile environments.
                            </p>
                            <p className="2xl:max-w-lg text-secondary/70 dark:text-white/70">
                                I&apos;ve reduced system failures by 20%, cut API response times by 40%,
                                and consistently delivered 95%+ code quality scores. I thrive at the
                                intersection of backend engineering and AI innovation.
                            </p>

                            {/* Quick info pills */}
                            <div className="flex flex-wrap gap-3 mt-2">
                                {[
                                    "📍 Pune, India",
                                    "🎓 B.Tech IT — VIIT",
                                    "⚡ CGPA 8.23 / 10",
                                    "🚀 Available Jun 2026",
                                ].map((item, i) => (
                                    <span
                                        key={i}
                                        className="bg-secondary/5 dark:bg-white/5 border border-secondary/10 dark:border-white/10 text-secondary dark:text-white text-sm px-4 py-1.5 rounded-full"
                                    >
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right — Cards grid */}
                    <div className={`grid md:grid-cols-3 gap-5 2xl:gap-7 ${inView ? "fade-in-up fade-in-up-delay-2" : "opacity-0"}`}>

                        {/* Card 1 — Highlight stat */}
                        <div className="relative bg-primary p-4 2xl:p-7 flex flex-col justify-between gap-8 md:gap-0 rounded-2xl overflow-hidden">
                            <div className="relative z-10 flex flex-col gap-2 lg:gap-4">
                                <div className="flex gap-1">
                                    {[...Array(5)].map((_, i) => (
                                        <svg key={i} width="16" height="16" viewBox="0 0 16 16" fill="#1F2A2E">
                                            <path d="M8 1.5l1.75 3.5 3.9.57-2.82 2.75.67 3.87L8 10.5l-3.5 1.69.67-3.87L2.35 5.57l3.9-.57L8 1.5z" />
                                        </svg>
                                    ))}
                                </div>
                                <p className="dark:text-secondary text-secondary">
                                    &quot;Delivered 8+ Agile features end-to-end with 95%+ SonarQube quality scores.&quot;
                                </p>
                            </div>
                            <div className="relative z-10">
                                <div className="relative border-b border-secondary/12 pb-5">
                                    <h2 className="dark:text-secondary text-secondary">4.8 / 5</h2>
                                    <p className="text-base text-secondary/70">Client satisfaction — Status7media</p>
                                </div>
                                <div className="flex items-center gap-3 pt-5">
                                    <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-primary font-bold text-sm flex-shrink-0">
                                        PB
                                    </div>
                                    <div>
                                        <p className="font-medium dark:text-secondary text-secondary">Pratik Bagul</p>
                                        <p className="text-base text-secondary/70">SDE · Pune, India</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Card 2 — Summary card */}
                        <div className="flex flex-col gap-5 2xl:gap-7">
                            <div className="w-full h-36 rounded-xl bg-secondary dark:bg-white/5 flex items-center justify-center">
                                <div className="text-center px-4">
                                    <p className="text-primary font-mono text-xs uppercase tracking-widest mb-2">Core Stack</p>
                                    <div className="flex flex-wrap justify-center gap-1.5">
                                        {["Python", "Java", "React", "FastAPI", "RAG"].map((t) => (
                                            <span key={t} className="text-white/80 dark:text-white/80 text-xs bg-white/10 px-2 py-0.5 rounded-full font-mono">{t}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <div className="bg-secondary dark:bg-lightgray/10 p-5 2xl:p-7 flex flex-col justify-between gap-8 rounded-xl">
                                <div>
                                    <h2 className="text-white">1+</h2>
                                    <p className="text-base text-white/70">Year of professional engineering experience</p>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <p className="text-white/60 text-xs">2 companies · 3 projects</p>
                                    <div className="flex gap-1.5">
                                        {["WK", "PA", "FL"].map((t) => (
                                            <span key={t} className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-secondary text-xs font-bold">{t}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Card 3 — Leadership */}
                        <div className="relative overflow-hidden p-5 2xl:p-7 border border-secondary/12 dark:border-white/30 flex flex-col justify-between gap-8 md:gap-0 rounded-2xl">
                            <div className="relative z-10">
                                <h2>20+</h2>
                                <p>Projects delivered on time</p>
                            </div>
                            <div className="flex flex-col gap-4 relative z-10">
                                <div>
                                    <p className="font-bold text-secondary dark:text-white">Status7media</p>
                                    <p className="text-sm text-secondary/60 dark:text-white/60">Founder &amp; Team Lead · Mar 2022–Present</p>
                                </div>
                                <p className="text-sm text-secondary/70 dark:text-white/70">
                                    Leading a 5-person digital media team with 100% on-time delivery and zero client rejections.
                                </p>
                            </div>
                            {/* Decorative circles */}
                            <div className="absolute -top-72 right-0 border border-secondary/12 dark:border-white/30 rounded-full w-[489px] h-[489px]" />
                            <div className="absolute -bottom-36 -right-14 border border-secondary/12 dark:border-white/30 rounded-full w-[489px] h-[489px]" />
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}

export default Aboutus;
