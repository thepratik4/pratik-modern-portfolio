"use client";

import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import { Code2, Layers, Database, Cloud, Cpu } from "lucide-react";

/* ── Skills Section ─────────────────────────────
   Replaces the Studiova Testimonial section with
   a categorized skills display featuring:
   - Tag clouds per category
   - Animated progress bars for key skills
   ─────────────────────────────────────────────── */

/* Lucide icon map per category */
const CATEGORY_ICONS: Record<string, React.ReactNode> = {
    Languages:    <Code2 size={15} />,
    Frameworks:   <Layers size={15} />,
    Databases:    <Database size={15} />,
    "Cloud & DevOps": <Cloud size={15} />,
    "AI & Tools": <Cpu size={15} />,
};

/* ── Component ─────────────────────────────── */
function Testimonial() {
    const [skillsData, setSkillsData] = useState<any>(null);
    const [activeCategory, setActiveCategory] = useState(0);
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

    useEffect(() => {
        fetch('/api/page-data')
            .then((res) => res.json())
            .then((data) => setSkillsData(data?.skillsData));
    }, []);

    const categories = skillsData?.categories || [];

    return (
        <section id="skills" className="bg-lightgray dark:bg-secondary py-20 md:py-40">
            <div className="container">
                <div className="flex flex-col gap-14 xl:gap-20">

                    {/* Section Header */}
                    <div className="flex flex-col xl:flex-row items-start gap-8">
                        <div className="flex items-center py-3 gap-4 md:gap-8 w-full max-w-xl">
                            <span className="bg-primary dark:text-secondary py-1.5 px-2.5 text-base font-medium rounded-full">
                                04
                            </span>
                            <div className="h-px w-16 bg-black/12 dark:bg-white/12" />
                            <p className="section-bedge py-1.5 px-4 rounded-full">Skills</p>
                        </div>
                        <div className="flex flex-col gap-5">
                            <h2 className="max-w-3xl">Technical Skills</h2>
                            <p className="max-w-2xl text-secondary/70 dark:text-white/70">
                                A full-stack toolkit spanning backend engineering, cloud platforms,
                                databases, and cutting-edge AI — with production experience across each.
                            </p>
                        </div>
                    </div>

                    {/* Category Tabs */}
                    <div className="flex flex-wrap gap-3">
                        {categories.map((cat: any, i: number) => (
                            <button
                                key={i}
                                onClick={() => setActiveCategory(i)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer
                                    ${activeCategory === i
                                        ? "bg-primary text-secondary"
                                        : "bg-secondary/5 dark:bg-white/10 text-secondary dark:text-white hover:bg-primary/20 border border-secondary/10 dark:border-white/10"
                                    }`}
                            >
                                {CATEGORY_ICONS[cat.name]}
                                {cat.name}
                            </button>
                        ))}
                    </div>

                    {/* Skills Display — Active Category */}
                    <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">

                        {/* Left — Tag cloud of all skills */}
                        <div className={`${inView ? "fade-in-up" : "opacity-0"}`}>
                            <h4 className="text-secondary dark:text-white mb-6 text-base font-semibold uppercase tracking-widest">
                                All Technologies
                            </h4>
                            <div className="flex flex-wrap gap-2.5">
                                {categories.flatMap((cat: any) =>
                                    cat.skills.map((skill: any) => (
                                        <span
                                            key={`${cat.name}-${skill.name}`}
                                            className={`skill-tag px-3.5 py-1.5 rounded-full border cursor-default transition-all duration-200
                                                ${categories[activeCategory]?.skills.some((s: any) => s.name === skill.name)
                                                    ? "bg-primary text-secondary border-primary font-semibold scale-105"
                                                    : "bg-secondary/5 dark:bg-white/5 border-secondary/10 dark:border-white/10 text-secondary/80 dark:text-white/60 hover:border-primary/50 hover:text-primary"
                                                }`}
                                        >
                                            {skill.name}
                                        </span>
                                    ))
                                )}
                            </div>
                        </div>

                        {/* Right — Progress bars for active category */}
                        <div className={`flex flex-col gap-5 ${inView ? "fade-in-up fade-in-up-delay-2" : "opacity-0"}`}>
                            <h4 className="text-secondary dark:text-white text-base font-semibold uppercase tracking-widest flex items-center gap-2">
                                {CATEGORY_ICONS[categories[activeCategory]?.name]}
                                {categories[activeCategory]?.name} — Proficiency
                            </h4>
                            {categories[activeCategory]?.skills.map((skill: any, i: number) => (
                                <div key={i} className="flex flex-col gap-2">
                                    <div className="flex justify-between items-center">
                                        <span className="skill-tag text-secondary dark:text-white font-medium">
                                            {skill.name}
                                        </span>
                                        <span className="text-secondary/60 dark:text-white/50 text-xs font-mono">
                                            {skill.level}%
                                        </span>
                                    </div>
                                    {/* Track */}
                                    <div className="w-full h-1.5 bg-secondary/10 dark:bg-white/10 rounded-full overflow-hidden">
                                        {/* Fill — uses CSS variable so fillBar animation works */}
                                        <div
                                            className="h-full bg-primary rounded-full skill-bar-fill"
                                            style={
                                                {
                                                    "--bar-width": `${skill.level}%`,
                                                    animationDelay: `${i * 0.1}s`,
                                                } as React.CSSProperties
                                            }
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Bottom tag row — soft skills */}
                    <div className={`flex flex-wrap gap-3 pt-4 border-t border-secondary/10 dark:border-white/10 ${inView ? "fade-in-up fade-in-up-delay-3" : "opacity-0"}`}>
                        <p className="text-secondary/50 dark:text-white/40 text-sm w-full mb-1">
                            Methodologies &amp; Practices
                        </p>
                        {["Agile / Scrum", "Spec-Driven Development", "Secure Coding", "Unit Testing", "Monitoring & Alerting", "Code Review", "API Design"].map((tag) => (
                            <span
                                key={tag}
                                className="text-sm text-secondary/70 dark:text-white/60 bg-secondary/5 dark:bg-white/5 border border-secondary/10 dark:border-white/10 px-3.5 py-1 rounded-full hover:border-primary/50 hover:text-primary transition-all duration-200 cursor-default"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
}

export default Testimonial;
