"use client";

import Image from "next/image";
import { Parallax, ParallaxProvider } from "react-scroll-parallax";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";

/* ── Typing effect hook ──────────────────────── */
const ROLES = [
    "Software Development Engineer",
    "Backend API Architect",
    "Generative AI Builder",
    "CI/CD Automation Engineer",
];

function useTypingEffect(words: string[], speed = 70, pause = 1800) {
    const [display, setDisplay] = useState("");
    const [wordIdx, setWordIdx] = useState(0);
    const [charIdx, setCharIdx] = useState(0);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        const current = words[wordIdx];
        let timeout: NodeJS.Timeout;

        if (!deleting && charIdx < current.length) {
            timeout = setTimeout(() => setCharIdx((c) => c + 1), speed);
        } else if (!deleting && charIdx === current.length) {
            timeout = setTimeout(() => setDeleting(true), pause);
        } else if (deleting && charIdx > 0) {
            timeout = setTimeout(() => setCharIdx((c) => c - 1), speed / 2);
        } else {
            setDeleting(false);
            setWordIdx((w) => (w + 1) % words.length);
        }

        setDisplay(current.substring(0, charIdx));
        return () => clearTimeout(timeout);
    }, [charIdx, deleting, wordIdx, words, speed, pause]);

    return display;
}

/* ── Component ───────────────────────────────── */
function HeroSection() {
    const role = useTypingEffect(ROLES);

    return (
        <ParallaxProvider>
            <Parallax speed={-25}>
                <section
                    id="hero"
                    className="relative flex items-end text-white bg-black h-full min-h-screen"
                >
                    {/* Background Image */}
                    <Image
                        src="/images/banner/banner-photo.png"
                        alt="Pratik Bagul — Software Development Engineer"
                        fill
                        priority
                        quality={90}
                        className="object-cover object-center"
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black/65" />

                    {/* Content */}
                    <div className="relative z-10 container text-left">
                        <div className="flex flex-col gap-6 Xxl:pb-20 pb-10">

                            {/* Tagline row — no spinning icon */}
                            <div className="fade-in-up">
                                <p className="text-white/70 max-w-md">
                                    Building{" "}
                                    <span className="text-primary">scalable backends</span>,{" "}
                                    <span className="text-primary">Agentic AI</span> pipelines, and
                                    reliable systems — one commit at a time.
                                </p>
                            </div>

                            {/* Name */}
                            <div className="flex flex-col lg:flex-row items-start lg:items-end gap-4 fade-in-up fade-in-up-delay-1">
                                <h1 className="large-heading">Pratik Bagul</h1>
                                <div>
                                    <div className="bg-primary rounded-full p-1.5 pl-8">
                                        <Image
                                            src={"/images/Icon/arrow-icon.svg"}
                                            alt="icon"
                                            height={52}
                                            width={52}
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Typing role */}
                            <div className="fade-in-up fade-in-up-delay-2">
                                <p className="text-2xl md:text-3xl font-medium text-white/90">
                                    <span className="typing-cursor pr-1">{role}</span>
                                </p>
                                <p className="text-white/50 text-base mt-1">
                                    Pune, Maharashtra, India
                                </p>
                            </div>

                            {/* CTAs */}
                            <div className="flex flex-wrap gap-4 mt-2 fade-in-up fade-in-up-delay-3">
                                {/* Download Resume */}
                                <a
                                    href="https://drive.google.com/file/d/14EIAtjkysdpDKPTXtem4ztNMLBTo5MeH/view"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex items-center gap-3 bg-primary hover:bg-white text-secondary font-bold px-7 py-3.5 rounded-full transition-all duration-300"
                                >
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                        <polyline points="7 10 12 15 17 10" />
                                        <line x1="12" y1="15" x2="12" y2="3" />
                                    </svg>
                                    Download Resume
                                </a>

                                {/* View Projects */}
                                <Link
                                    href="/#projects"
                                    className="flex items-center gap-3 border border-white/40 hover:border-primary hover:text-primary text-white font-bold px-7 py-3.5 rounded-full transition-all duration-300"
                                >
                                    View Projects
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M7 17L17 7M17 7H7M17 7v10" />
                                    </svg>
                                </Link>
                            </div>

                            {/* Social quick links */}
                            <div className="flex items-center gap-4 mt-2 fade-in-up fade-in-up-delay-4">
                                <a
                                    href="https://github.com/thepratik4"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-1.5 text-white/50 hover:text-primary transition-colors duration-200 text-sm font-medium"
                                >
                                    <Github size={15} /> GitHub
                                </a>
                                <a
                                    href="https://linkedin.com/in/pratik-bagul-2230a9256"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-1.5 text-white/50 hover:text-primary transition-colors duration-200 text-sm font-medium"
                                >
                                    <Linkedin size={15} /> LinkedIn
                                </a>
                                <a
                                    href="https://mail.google.com/mail/?view=cm&fs=1&to=pratikthebagul@gmail.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-1.5 text-white/50 hover:text-primary transition-colors duration-200 text-sm font-medium"
                                >
                                    <Mail size={15} /> Email
                                </a>
                            </div>

                        </div>
                    </div>

                    {/* Scroll-down indicator */}
                    <div className="absolute bottom-8 right-8 z-10 flex flex-col items-center gap-2 animate-bounce">
                        <span className="text-white/40 text-xs tracking-widest rotate-90 mb-2">SCROLL</span>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2">
                            <path d="M12 5v14M5 12l7 7 7-7" />
                        </svg>
                    </div>
                </section>
            </Parallax>
        </ParallaxProvider>
    );
}

export default HeroSection;
