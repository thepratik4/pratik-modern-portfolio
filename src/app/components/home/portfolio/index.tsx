"use client";

import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import Image from "next/image";

/* ── Experience Timeline Section ─────────────────
   Replaces the Studiova Portfolio/Swiper section.
   Shows Wolters Kluwer and Precision Autotech.
   ─────────────────────────────────────────────── */
function Portfolio() {
    const [experienceData, setExperienceData] = useState<any[]>([]);
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

    useEffect(() => {
        fetch('/api/page-data')
            .then((res) => res.json())
            .then((data) => setExperienceData(data?.experienceData || []));
    }, []);

    return (
        <section id="experience" className="bg-lightgray dark:bg-darkblack py-20 md:py-40">
            <div className="container">
                <div className="flex flex-col gap-16 md:gap-24">

                    {/* Section Header */}
                    <div className="flex flex-col xl:flex-row items-start gap-8">
                        <div className="flex items-center py-3 gap-4 md:gap-8 w-full max-w-xl">
                            <span className="bg-primary py-1.5 px-2.5 text-base font-medium rounded-full dark:text-secondary">
                                02
                            </span>
                            <div className="h-px w-16 bg-black/12 dark:bg-white/12" />
                            <p className="section-bedge py-1.5 px-4 rounded-full">Experience</p>
                        </div>
                        <div className="flex flex-col gap-5">
                            <h2 className="max-w-3xl">Work Experience</h2>
                            <p className="max-w-2xl text-secondary/70 dark:text-white/70">
                                1+ year of hands-on engineering across enterprise AI automation
                                and full-stack product development.
                            </p>
                        </div>
                    </div>

                    {/* Timeline */}
                    <div ref={ref} className="flex flex-col gap-8 md:gap-12">
                        {experienceData.map((exp, index) => (
                            <ExperienceCard
                                key={exp.id}
                                exp={exp}
                                index={index}
                                inView={inView}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

/* ── Single Experience Card ──────────────────── */
function ExperienceCard({ exp, index, inView }: { exp: any; index: number; inView: boolean }) {
    return (
        <div
            className={`relative flex gap-6 md:gap-10 ${inView ? `fade-in-up fade-in-up-delay-${index + 1}` : "opacity-0"}`}
        >
            {/* Timeline dot + line */}
            <div className="flex flex-col items-center">
                <div className="w-12 h-12 flex-shrink-0 rounded-full bg-primary flex items-center justify-center text-secondary font-bold text-sm">
                    {String(index + 1).padStart(2, "0")}
                </div>
                {index < 1 && (
                    <div className="w-0.5 flex-1 mt-3 bg-secondary/15 dark:bg-white/10 min-h-8" />
                )}
            </div>

            {/* Card */}
            <div className="flex-1 bg-white dark:bg-twilliteblack rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow duration-300 mb-4">
                {/* Header row */}
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-5">
                    <div>
                        <div className="flex items-center gap-3 mb-1.5 flex-wrap">
                            {exp.logo && (
                                <div className="w-10 h-10 rounded-xl bg-white p-1 flex items-center justify-center shadow-xs border border-secondary/10 dark:border-white/15 flex-shrink-0 overflow-hidden">
                                    <Image
                                        src={exp.logo}
                                        alt={`${exp.company} Logo`}
                                        width={40}
                                        height={40}
                                        className="object-contain w-full h-full"
                                    />
                                </div>
                            )}
                            <h3 className="text-xl md:text-2xl font-bold text-secondary dark:text-white">
                                {exp.company}
                            </h3>
                            <span className="bg-primary/20 text-secondary dark:text-secondary px-2.5 py-0.5 rounded-full text-xs font-medium">
                                {exp.type}
                            </span>
                        </div>
                        <p className="text-primary font-semibold text-lg">{exp.role}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                        <p className="text-secondary/70 dark:text-white/60 text-sm font-medium">
                            {exp.duration}
                        </p>
                        <p className="text-secondary/50 dark:text-white/40 text-sm">
                            {exp.location}
                        </p>
                    </div>
                </div>

                {/* Bullet points */}
                <ul className="flex flex-col gap-2.5 mb-6">
                    {exp.highlights.map((point: string, i: number) => (
                        <li key={i} className="flex items-start gap-3">
                            <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary mt-2.5" />
                            <p className="text-base text-secondary/75 dark:text-white/70 leading-relaxed">
                                {point}
                            </p>
                        </li>
                    ))}
                </ul>

                {/* Tech stack tags */}
                <div className="flex flex-wrap gap-2">
                    {exp.techStack.map((tag: string, i: number) => (
                        <span
                            key={i}
                            className="skill-tag bg-secondary/5 dark:bg-white/5 border border-secondary/10 dark:border-white/10 text-secondary dark:text-white/80 px-3 py-1 rounded-full hover:bg-primary hover:text-secondary hover:border-primary transition-all duration-200 cursor-default"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Portfolio;
