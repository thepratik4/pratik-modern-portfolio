"use client";

import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import { GraduationCap, Rocket, BadgeCheck, Cloud, Bot } from "lucide-react";

/* ── Education & Certifications Section ──────────
   Replaces the Studiova Team section.
   Shows VIIT B.Tech, AWS & Anthropic certs,
   and Status7media leadership.
   ─────────────────────────────────────────────── */
const Team = (props: { teamdataNumber: string }) => {
    const { teamdataNumber } = props;
    const [educationData, setEducationData] = useState<any>(null);
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

    useEffect(() => {
        fetch('/api/page-data')
            .then((res) => res.json())
            .then((data) => setEducationData(data?.educationData));
    }, []);

    return (
        <section id="education" className="dark:bg-darkblack py-20 md:py-40">
            <div className="container">
                <div ref={ref} className="flex flex-col gap-14 xl:gap-20">

                    {/* Section Header */}
                    <div className="flex flex-col xl:flex-row items-start gap-8">
                        <div className="flex items-center py-3 gap-4 md:gap-8 w-full max-w-xl">
                            <span className="bg-primary dark:text-secondary py-1.5 px-2.5 text-base font-medium rounded-full">
                                {teamdataNumber || '05'}
                            </span>
                            <div className="h-px w-16 bg-black/12 dark:bg-white/12" />
                            <p className="section-bedge py-1.5 px-4 rounded-full">Education</p>
                        </div>
                        <div className="flex flex-col gap-5">
                            <h2 className="max-w-3xl">Education &amp; Certifications</h2>
                            <p className="max-w-2xl text-secondary/70 dark:text-white/70">
                                Academic foundation in Information Technology, validated with
                                industry certifications in Cloud and AI.
                            </p>
                        </div>
                    </div>

                    {/* Main content grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">

                        {/* ── Degree Card (2-column span) ── */}
                        <div className={`lg:col-span-2 relative overflow-hidden rounded-2xl bg-secondary text-white p-7 md:p-10 flex flex-col justify-between gap-10 ${inView ? "fade-in-up" : "opacity-0"}`}>
                            {/* Decorative rings */}
                            <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full border border-white/5" />
                            <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full border border-white/5" />

                            <div className="relative z-10">
                                <div className="flex items-center gap-3 mb-5">
                                    <GraduationCap size={28} className="text-primary flex-shrink-0" />
                                    <span className="text-primary font-mono text-sm uppercase tracking-widest">
                                        Bachelor of Technology
                                    </span>
                                </div>
                                <h3 className="text-white text-2xl md:text-3xl font-bold mb-1">
                                    Information Technology
                                </h3>
                                <p className="text-white/60 text-lg mb-6">
                                    VIIT, Pune (Vishwakarma Institute of Information Technology)
                                </p>

                                {/* Stats row */}
                                <div className="flex flex-wrap gap-8 mb-8">
                                    <div>
                                        <p className="text-3xl font-bold text-primary">
                                            {educationData?.degree?.cgpa}
                                        </p>
                                        <p className="text-white/50 text-sm">CGPA</p>
                                    </div>
                                    <div>
                                        <p className="text-3xl font-bold text-white">2022–26</p>
                                        <p className="text-white/50 text-sm">Duration</p>
                                    </div>
                                    <div>
                                        <p className="text-3xl font-bold text-white">Pune</p>
                                        <p className="text-white/50 text-sm">Location</p>
                                    </div>
                                </div>

                                {/* Coursework */}
                                <div>
                                    <p className="text-white/50 text-xs uppercase tracking-widest mb-3">
                                        Key Coursework
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {educationData?.degree?.coursework?.map((course: string) => (
                                            <span
                                                key={course}
                                                className="skill-tag bg-white/10 border border-white/10 text-white/80 px-3 py-1 rounded-full text-xs"
                                            >
                                                {course}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* ── Right column: Certs + Leadership ── */}
                        <div className="flex flex-col gap-6">

                            {/* Certifications */}
                            <div className={`flex flex-col gap-4 ${inView ? "fade-in-up fade-in-up-delay-2" : "opacity-0"}`}>
                                <h4 className="text-secondary dark:text-white text-sm font-semibold uppercase tracking-widest">
                                    Certifications
                                </h4>
                                {educationData?.certifications?.map((cert: any, i: number) => (
                                    <div
                                        key={i}
                                        className="flex items-center gap-4 p-4 rounded-xl border border-secondary/10 dark:border-white/10 bg-white dark:bg-twilliteblack hover:border-primary/50 transition-all duration-200"
                                    >
                                        {cert.name === "AWS Academy Cloud Foundations"
                                            ? <Cloud size={22} className="text-primary flex-shrink-0" />
                                            : <Bot size={22} className="text-primary flex-shrink-0" />
                                        }
                                        <div>
                                            <p className="font-semibold text-secondary dark:text-white text-sm leading-tight">
                                                {cert.name}
                                            </p>
                                            <p className="text-secondary/60 dark:text-white/50 text-xs">
                                                {cert.issuer} · {cert.year}
                                            </p>
                                        </div>
                                        <div className="ml-auto">
                                            <BadgeCheck size={18} className="text-primary" />
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Leadership */}
                            <div className={`flex-1 rounded-2xl bg-primary p-6 flex flex-col gap-4 ${inView ? "fade-in-up fade-in-up-delay-3" : "opacity-0"}`}>
                                <div className="flex items-center gap-2">
                                    <Rocket size={20} className="text-secondary flex-shrink-0" />
                                    <span className="text-secondary font-mono text-xs uppercase tracking-widest">
                                        Leadership
                                    </span>
                                </div>
                                <div>
                                    <h4 className="text-secondary font-bold text-lg">
                                        {educationData?.leadership?.title}
                                    </h4>
                                    <p className="text-secondary/70 text-sm">
                                        {educationData?.leadership?.organization} · {educationData?.leadership?.duration}
                                    </p>
                                </div>
                                <ul className="flex flex-col gap-2 flex-1">
                                    {educationData?.leadership?.highlights?.map((point: string, i: number) => (
                                        <li key={i} className="flex items-start gap-2">
                                            <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-secondary mt-2" />
                                            <p className="text-secondary/80 text-sm leading-relaxed">{point}</p>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default Team;
