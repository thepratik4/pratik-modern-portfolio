import { NextResponse } from "next/server";

// =============================================
// IMPACT METRICS (was statsFactData)
// =============================================
const statsFactData = {
    number: '01',
    name: "Impact",
    heading: "Building reliable systems that deliver measurable results.",
    description: "1+ year of hands-on experience driving real outcomes — from slashing API latency by 40% to building AI-powered CI/CD pipelines that reduced deployment failures by 20%.",
    scoreData: [
        {
            number: 20,
            numberValue: '%',
            scoreDescp: "Reduction in deployment failures via RAG-powered CI/CD automation"
        },
        {
            number: 40,
            numberValue: '%',
            scoreDescp: "API response time cut (2.5s → 1.5s) through SQL optimization"
        },
        {
            number: 95,
            numberValue: '%',
            scoreDescp: "SonarQube code quality score across 8+ Agile features delivered"
        },
    ],
    managerProfile: {
        image: null,
        name: "Pratik Bagul",
        position: "Software Development Engineer"
    },
    keypoint: [
        "Open to full-time SDE roles",
        "Available from June 2026",
        "Based in Pune, India — open to relocation"
    ]
};

// =============================================
// EXPERIENCE DATA
// =============================================
const experienceData = [
    {
        id: 1,
        company: "Wolters Kluwer",
        logo: "/images/logo/b84faec70ea27936d81ce0beec47c804.png",
        role: "Software Development Engineer Intern",
        duration: "Jan 2026 – Jun 2026",
        location: "Pune, Maharashtra, India",
        type: "Internship",
        highlights: [
            "Built a RAG-powered CI/CD automation system using Bamboo MCP, Bitbucket MCP, and LLMs to analyze 500+ build failures/month, reducing deployment failures by 20%.",
            "Developed Agentic AI workflows integrating LLMs with enterprise CI/CD tools to automate root-cause analysis, auto-creating 30+ Jira tickets per sprint.",
            "Implemented RAG over 10,000+ CI logs and source code repositories with 90%+ retrieval accuracy.",
            "Integrated Bamboo, Bitbucket, and Jira with LLM-powered agents to generate 50+ unit tests per release across 5 engineering teams.",
            "Delivered 8+ Agile features end-to-end with 95%+ SonarQube code quality scores."
        ],
        techStack: ["PHP", "Symfony", "REST APIs", "Bamboo", "Bitbucket", "RAG", "LLM", "Jira", "GitHub Copilot"]
    },
    {
        id: 2,
        company: "Precision Autotech (Mahindra Partner)",
        role: "Full-Stack Software Engineer (Contract)",
        duration: "Sep 2025 – Dec 2025",
        location: "Remote",
        type: "Contract",
        highlights: [
            "Built full-stack customer inquiry platform (React.js, MySQL) serving 1,000+ daily active users.",
            "Cut inquiry response time by 40% (2.5s → 1.5s) via optimized SQL queries and REST API redesign.",
            "Reduced backend complexity by 35% (15,000 → 9,750 LOC) via OOP abstraction layers.",
            "Delivered 6 client-facing solutions, increasing customer engagement by 20%."
        ],
        techStack: ["React.js", "MySQL", "REST APIs", "JavaScript", "OOP", "SQL Optimization"]
    }
];

// =============================================
// PROJECTS DATA
// =============================================
const projectsData = [
    {
        id: 1,
        title: "Finlytics",
        subtitle: "Agentic Financial Analytics with RAG",
        duration: "Jul 2025 – Nov 2025",
        github: "https://github.com/thepratik4/finlytics",
        coverImage: "/images/projects/finlytics.png",
        description: "Autonomous RAG-powered stock analysis engine that slashes report generation from 15+ minutes to just 2–3 minutes for 50+ daily analyses.",
        highlights: [
            "Built autonomous RAG stock analysis engine: 15+ min → 2–3 min for 50+ daily reports.",
            "Engineered vector embedding system over 10,000+ documents; optimized latency 40–50% via Redis caching.",
            "Implemented domain-specific prompt engineering for financial risk assessment with 95%+ output validation accuracy."
        ],
        techStack: ["React.js", "Python", "Flask", "MongoDB", "LangChain", "Gemini API", "Redis", "RAG"]
    },
    {
        id: 2,
        title: "Quant Analytics Dashboard",
        subtitle: "Quantitative Market Intelligence Platform",
        duration: "2025",
        github: "https://github.com/thepratik4/quant-stream-analytics",
        coverImage: "/images/projects/quant.png",
        description: "Data-driven quantitative analytics dashboard for market intelligence, pattern recognition, and investment signal generation.",
        highlights: [
            "Built real-time market data ingestion pipeline with automated data normalization.",
            "Implemented quantitative signal generation algorithms for pattern recognition.",
            "Designed interactive visualization dashboard for market analytics and portfolio tracking."
        ],
        techStack: ["Python", "React.js", "FastAPI", "PostgreSQL", "Data Analytics", "REST APIs"]
    }
];

// =============================================
// SKILLS DATA
// =============================================
const skillsData = {
    categories: [
        {
            name: "Languages",
            icon: "💻",
            skills: [
                { name: "Python", level: 90 },
                { name: "Java", level: 80 },
                { name: "JavaScript", level: 85 },
                { name: "TypeScript", level: 75 },
                { name: "PHP", level: 80 },
                { name: "C++", level: 70 },
                { name: "SQL", level: 85 }
            ]
        },
        {
            name: "Frameworks",
            icon: "⚙️",
            skills: [
                { name: "React.js", level: 85 },
                { name: "FastAPI", level: 80 },
                { name: "Node.js", level: 75 },
                { name: "Symfony", level: 75 },
                { name: "LangChain", level: 80 },
                { name: "Flask", level: 75 }
            ]
        },
        {
            name: "Databases",
            icon: "🗄️",
            skills: [
                { name: "MySQL", level: 85 },
                { name: "PostgreSQL", level: 80 },
                { name: "MongoDB", level: 80 },
                { name: "Redis", level: 70 }
            ]
        },
        {
            name: "Cloud & DevOps",
            icon: "☁️",
            skills: [
                { name: "AWS", level: 75 },
                { name: "Docker", level: 70 },
                { name: "CI/CD", level: 85 },
                { name: "Bamboo", level: 80 },
                { name: "Git", level: 90 },
                { name: "GitHub Copilot", level: 85 }
            ]
        },
        {
            name: "AI & Tools",
            icon: "🤖",
            skills: [
                { name: "Generative AI", level: 85 },
                { name: "RAG", level: 85 },
                { name: "LLM Integration", level: 80 },
                { name: "Agile/Scrum", level: 90 },
                { name: "SonarQube", level: 80 }
            ]
        }
    ]
};

// =============================================
// EDUCATION DATA
// =============================================
const educationData = {
    degree: {
        institution: "VIIT, Pune",
        degree: "B.Tech in Information Technology",
        duration: "May 2022 – May 2026",
        cgpa: "8.23 / 10.0",
        coursework: ["DSA", "OOP", "DBMS", "Software Engineering", "Cloud Computing", "AI"]
    },
    certifications: [
        {
            name: "AWS Academy Cloud Foundations",
            issuer: "Amazon Web Services",
            year: "2025",
            icon: "☁️"
        },
        {
            name: "Claude 101",
            issuer: "Anthropic",
            year: "2025",
            icon: "🤖"
        }
    ],
    leadership: {
        title: "Founder & Team Lead",
        organization: "Status7media",
        duration: "Mar 2022 – Present",
        highlights: [
            "Lead a 5-person digital media team, delivering 20+ client projects with 100% on-time delivery.",
            "Maintained 4.8/5.0 client satisfaction rating, zero rejections, and 3 repeat clients."
        ]
    }
};

// =============================================
// SERVICES SLIDER (tech buzzwords for hero ticker)
// =============================================
const servicesSliderData = [
    "Backend Engineering", "REST APIs", "Generative AI", "RAG Systems",
    "CI/CD Automation", "React.js", "Python", "FastAPI", "LLM Integration",
    "DevOps", "Agile", "SonarQube"
];

export const GET = async () => {
    return NextResponse.json({
        statsFactData,
        experienceData,
        projectsData,
        skillsData,
        educationData,
        servicesSliderData
    });
};