"use client";

import { Mail, Phone, Linkedin, Github, ArrowUpRight, Copy, Check } from "lucide-react";
import { useInView } from "react-intersection-observer";
import { useState } from "react";

/* ── Contact Section ─────────────────────────────
   Full-width layout — no form.
   Contact cards spread across the space.
   ─────────────────────────────────────────────── */
const Contact = (props: { contactdataNumber: string }) => {
    const { contactdataNumber } = props;
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
    const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

    const handleCopy = (e: React.MouseEvent, value: string, index: number) => {
        e.preventDefault();
        e.stopPropagation();
        navigator.clipboard.writeText(value).then(() => {
            setCopiedIndex(index);
            setTimeout(() => setCopiedIndex(null), 2000);
        });
    };

    const contactLinks = [
        {
            icon: <Mail size={24} strokeWidth={1.8} />,
            label: "Email",
            display: "pratikthebagul@gmail.com",
            href: "https://mail.google.com/mail/?view=cm&fs=1&to=pratikthebagul@gmail.com",
            newTab: true,
            desc: "Drop me a line anytime",
            copyValue: "pratikthebagul@gmail.com",
        },
        {
            icon: <Phone size={24} strokeWidth={1.8} />,
            label: "Phone",
            display: "+91 90282 04140",
            href: "tel:+919028204140",
            newTab: false,
            desc: "Available Mon – Fri, 10am – 7pm IST",
            copyValue: "+919028204140",
        },
        {
            icon: <Linkedin size={24} strokeWidth={1.8} />,
            label: "LinkedIn",
            display: "linkedin.com/in/pratik-bagul",
            href: "https://www.linkedin.com/in/pratik-bagul-2230a9256/",
            newTab: true,
            desc: "Let's connect professionally",
            copyValue: "https://www.linkedin.com/in/pratik-bagul-2230a9256/",
        },
        {
            icon: <Github size={24} strokeWidth={1.8} />,
            label: "GitHub",
            display: "github.com/thepratik4",
            href: "https://github.com/thepratik4",
            newTab: true,
            desc: "Check out my open-source work",
            copyValue: "https://github.com/thepratik4",
        },
    ];

    return (
        <section id="contact" className="py-20 md:py-40 dark:bg-darkblack">
            <div className="container">
                <div className="flex flex-col gap-14 xl:gap-20">

                    {/* Section header */}
                    <div className="flex flex-col xl:flex-row items-start gap-8">
                        <div className="flex items-center py-3 gap-4 md:gap-8 w-full max-w-xl">
                            <span className="bg-primary dark:text-secondary py-1.5 px-2.5 text-base font-medium rounded-full">
                                {contactdataNumber || '06'}
                            </span>
                            <div className="h-px w-16 bg-black/12 dark:bg-white/12" />
                            <p className="section-bedge py-1.5 px-4 rounded-full">Contact</p>
                        </div>
                        <div className="flex flex-col gap-5">
                            <h2 className="max-w-3xl">Let&apos;s work together</h2>
                            <p className="max-w-2xl text-secondary/70 dark:text-white/70">
                                I&apos;m actively looking for SDE opportunities starting June 2026.
                                Whether it&apos;s a full-time role, contract, or a great project — reach out through any channel below.
                            </p>
                        </div>
                    </div>

                    {/* Contact cards — 2×2 grid on desktop */}
                    <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                        {contactLinks.map((link, i) => (
                            <a
                                key={i}
                                href={link.href}
                                target={link.newTab ? "_blank" : "_self"}
                                rel={link.newTab ? "noopener noreferrer" : undefined}
                                className={`group relative flex flex-col gap-5 p-6 rounded-2xl border border-secondary/10 dark:border-white/10 bg-white dark:bg-twilliteblack hover:border-primary/60 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer ${inView ? `fade-in-up` : "opacity-0"}`}
                                style={{ animationDelay: `${i * 0.1}s` }}
                            >
                                {/* Top row — icon + arrow */}
                                <div className="flex items-start justify-between">
                                    <div className="bg-primary/15 dark:bg-primary/20 p-3 rounded-xl text-primary group-hover:bg-primary group-hover:text-secondary transition-all duration-300">
                                        {link.icon}
                                    </div>
                                    <ArrowUpRight
                                        size={18}
                                        className="text-secondary/30 dark:text-white/30 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300"
                                    />
                                </div>

                                {/* Label */}
                                <div className="flex flex-col gap-1.5">
                                    <p className="text-xs text-secondary/50 dark:text-white/40 uppercase tracking-widest font-medium">
                                        {link.label}
                                    </p>
                                    <span className="text-secondary dark:text-white font-semibold text-sm leading-snug group-hover:text-primary transition-colors duration-200 break-all">
                                        {link.display}
                                    </span>
                                    <p className="text-secondary/50 dark:text-white/40 text-xs mt-0.5">
                                        {link.desc}
                                    </p>
                                </div>

                                {/* Copy button */}
                                <button
                                    onClick={(e) => handleCopy(e, link.copyValue, i)}
                                    title="Copy"
                                    className="absolute bottom-4 right-4 flex items-center gap-1 text-secondary/30 dark:text-white/25 hover:text-primary transition-colors duration-200 cursor-pointer"
                                >
                                    {copiedIndex === i ? (
                                        <Check size={14} className="text-primary" />
                                    ) : (
                                        <Copy size={14} />
                                    )}
                                </button>
                            </a>
                        ))}
                    </div>

                    {/* Profile badge + availability strip */}
                    <div className={`flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-8 border-t border-secondary/10 dark:border-white/10 ${inView ? "fade-in-up fade-in-up-delay-3" : "opacity-0"}`}>
                        <div className="flex items-center gap-5">
                            <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center text-secondary text-xl font-black flex-shrink-0">
                                PB
                            </div>
                            <div>
                                <p className="font-semibold text-secondary dark:text-white">Pratik Bagul</p>
                                <span className="text-sm text-secondary/70 dark:text-white/70">
                                    Software Development Engineer
                                </span>
                            </div>
                        </div>

                        {/* Availability badge */}
                        <div className="flex items-center gap-2.5 bg-primary/10 dark:bg-primary/15 border border-primary/30 px-5 py-2.5 rounded-full">
                            <span className="w-2 h-2 rounded-full bg-primary animate-pulse flex-shrink-0" />
                            <span className="text-sm font-medium text-secondary dark:text-white">
                                Open to opportunities — June 2026
                            </span>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Contact;
