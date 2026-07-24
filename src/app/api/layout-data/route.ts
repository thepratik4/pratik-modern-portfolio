import { NextResponse } from "next/server";

const MenuData = [
  {
    id: 1,
    title: "Home",
    path: "/",
    newTab: false,
  },
  {
    id: 2,
    title: "About",
    path: "/#about",
    newTab: false,
  },
  {
    id: 3,
    title: "Experience",
    path: "/#experience",
    newTab: false,
  },
  {
    id: 4,
    title: "Projects",
    path: "/#projects",
    newTab: false,
  },
  {
    id: 5,
    title: "Skills",
    path: "/#skills",
    newTab: false,
  },
  {
    id: 6,
    title: "Education",
    path: "/#education",
    newTab: false,
  },
  {
    id: 7,
    title: "Contact",
    path: "/#contact",
    newTab: false,
  }
];


const footerData = {
    name: "Pratik Bagul",
    tagline: "Let's build something great together?",
    info: [
        {
          icon: "/images/footer/email-arrow.svg",
          link: "pratikthebagul@gmail.com",
          href: "https://mail.google.com/mail/?view=cm&fs=1&to=pratikthebagul@gmail.com",
        },
        {
            icon: "/images/footer/Location.svg",
            link: "Pune, Maharashtra, India",
            href: "https://maps.app.goo.gl/pune"
        }
    ],
    links: [
        { name: "Home", href: "/" },
        { name: "About", href: "/#about" },
        { name: "Experience", href: "/#experience" },
        { name: "Projects", href: "/#projects" },
        { name: "Skills", href: "/#skills" },
        { name: "Education", href: "/#education" },
        { name: "Contact", href: "/#contact" },
    ],
    socialLinks: [
        { name: "GitHub", href: "https://github.com/thepratik4" },
        { name: "LinkedIn", href: "https://www.linkedin.com/in/pratik-bagul-2230a9256/" },
    ],
    copyright: "© Pratik Bagul 2026. All rights reserved."
};

export const GET = async () => {
    return NextResponse.json({
        footerData,
        MenuData
    });
};