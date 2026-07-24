"use client";

import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

/* ── Impact Metrics Section ─────────────────────
   Replaces Studiova StatsFacts with Pratik's
   measurable engineering achievements.
   ─────────────────────────────────────────────── */
function StatsFacts() {
    const [statsFactData, setStatsFactData] = useState<any>(null);
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.4,
    });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch('/api/page-data');
                if (!res.ok) throw new Error('Failed to fetch');
                const data = await res.json();
                if (data) {
                    setStatsFactData(data?.statsFactData);
                }
            } catch (error) {
                console.error('Error fetching impact metrics:', error);
            }
        };
        fetchData();
    }, []);

    return (
        <section id="impact" className="relative bg-white dark:bg-secondary overflow-hidden">
            <div className="relative py-20 md:py-40 z-10">
                <div className="container">
                    <div className="flex flex-col xl:flex xl:flex-row items-start gap-8">

                        {/* Left — Badge */}
                        <div className="flex items-center py-3 gap-4 md:gap-8 w-full max-w-xl">
                            <span className="bg-primary py-1.5 px-2.5 text-base font-medium rounded-full dark:text-secondary">
                                {statsFactData?.number || '01'}
                            </span>
                            <div className="h-px w-16 bg-black/12 dark:bg-white/12" />
                            <p className="section-bedge py-1.5 px-4 rounded-full">
                                {statsFactData?.name || 'Impact'}
                            </p>
                        </div>

                        {/* Right — Content */}
                        <div className="flex flex-col gap-11">
                            <div className="flex flex-col gap-5">
                                <h2 className="max-w-3xl">{statsFactData?.heading}</h2>
                                <p className="max-w-xl text-secondary/70 dark:text-white/70">
                                    {statsFactData?.description}
                                </p>
                            </div>

                            {/* CountUp Stats */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8" ref={ref}>
                                {statsFactData?.scoreData?.map((value: any, index: any) => (
                                    <div
                                        key={index}
                                        className={`flex flex-col gap-5 pt-4 md:pt-11 border-t border-secondary/12 dark:border-white/12 fade-in-up fade-in-up-delay-${index + 1}`}
                                    >
                                        <h3 className="text-5xl md:text-6xl Xxl:text-7xl font-bold">
                                            {inView
                                                ? <CountUp start={0} end={value.number} duration={2.5} />
                                                : "0"}
                                            {value.numberValue && <span>{value.numberValue}</span>}
                                            <span className="text-primary">+</span>
                                        </h3>
                                        <p className="text-base text-secondary/70 dark:text-white/70">
                                            {value.scoreDescp}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            {/* CTA */}
                            <div>
                                <Link
                                    href="/#about"
                                    className="group flex gap-4 items-center w-fit"
                                >
                                    <span className="text-lg font-bold text-secondary dark:text-white group-hover:text-primary transition-colors duration-200">
                                        About me
                                    </span>
                                    <svg className="group-hover:translate-x-1 transition-transform duration-200" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M5 12h14M12 5l7 7-7 7" />
                                    </svg>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Background decorative */}
            <div className="absolute -bottom-28 -left-20">
                <Image src={"/images/home/statsfact/sectionbg.png"} alt="bg" height={590} width={590} className="dark:hidden" />
                <Image src={"/images/home/statsfact/sectionbgdark.png"} alt="bg" height={590} width={590} className="hidden dark:block" />
            </div>
        </section>
    );
}

export default StatsFacts;
