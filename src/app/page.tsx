import { Metadata } from "next";
import Contact from "./components/home/contact";
import HeroSection from "./components/home/hero";
import Portfolio from "./components/home/portfolio";
import Services from "./components/home/services";
import StatsFacts from "./components/home/stats-facts";
import Testimonial from "./components/home/testimonial";
import Team from "./components/home/team";

export const metadata: Metadata = {
    title: "Pratik Bagul | Software Development Engineer",
    description:
        "Software Development Engineer with 1+ years of experience building scalable backend services, REST APIs, and AI-powered CI/CD automation pipelines. Skilled in Python, Java, React.js, FastAPI, and Generative AI.",
    keywords: [
        "Pratik Bagul",
        "Software Development Engineer",
        "SDE",
        "Backend Engineer",
        "Python Developer",
        "React Developer",
        "Generative AI",
        "RAG",
        "FastAPI",
        "Portfolio",
        "Pune India"
    ],
    authors: [{ name: "Pratik Bagul", url: "https://github.com/thepratik4" }],
    openGraph: {
        title: "Pratik Bagul | Software Development Engineer",
        description:
            "1+ year building scalable APIs, Agentic AI workflows, and CI/CD automation. Based in Pune, India.",
        type: "website",
    },
};

export default function Home() {
  return (
    <>
      {/* Hero — Name, Role, Typing Effect, CTA */}
      <HeroSection />

      {/* 01 — Impact Metrics */}
      <StatsFacts />

      {/* 02 — Experience Timeline */}
      <Portfolio />

      {/* 03 — Projects Grid */}
      <Services />

      {/* 04 — Skills */}
      <Testimonial />

      {/* 05 — Education & Certifications */}
      <Team teamdataNumber="05" />

      {/* 06 — Contact */}
      <Contact contactdataNumber="06" />
    </>
  );
}
