import image1 from "../assets/shutter-speed-BQ9usyzHx_w-unsplash.jpg"
import image2 from "../assets/timothy-exodus-P-t_ABQlPxY-unsplash.jpg"
import image3 from "../assets/campaign-creators-iEiUITs149M-unsplash.jpg"
import academyImg from "../assets/images/academy_hero_malawi_1796193950448.jpg"

export const projects = [
  {
    name: "Softkhlome Academy",
    category: "Education & Coding Platform",
    status: "Live Production Platform",
    statusTone: "live",
    stack: ["React 19", "Express SSR", "Bilingual EN / NY"],
    description:
      "Softkhlome's bilingual Chichewa and English learning platform featuring 54 structured courses, live browser code labs, interactive quizzes, progress tracking, and completion certificates.",
    image: academyImg,
    link: "/learn",
    isInternal: true,
    ctaLabel: "Explore Live Academy"
  },
  {
    name: "WAFAA Website Redesign",
    category: "Nonprofit Web Redesign",
    status: "Redesign Prototype",
    statusTone: "prototype",
    stack: ["React", "Responsive UI"],
    description:
      "A comprehensive website redesign for the Women and Families Ascending Association (WAFAA), crafted to improve community outreach, program visibility, mobile accessibility, and supporter engagement.",
    image: image3,
    link: "https://applet-green-nine.vercel.app",
    isInternal: false,
    ctaLabel: "View Redesign Demo"
  },
  {
    name: "SignLink",
    category: "Accessibility & Web Platform",
    status: "Interactive AI Prototype",
    statusTone: "prototype",
    stack: ["AI Studio", "Sign Language UI"],
    description:
      "SignLink is an interactive web platform engineered for seamless digital communication and accessible workflows, pairing a fast, responsive interface with reliable modern architecture.",
    image: image1,
    link: "https://sign-link.ai.studio",
    isInternal: false,
    ctaLabel: "Open Prototype"
  },
  {
    name: "Pharmasharp",
    category: "Healthcare & Education",
    status: "In Development (Coming Soon)",
    statusTone: "development",
    stack: ["WordPress", "Healthcare Hub"],
    description:
      "A dedicated pharmaceutical resource platform serving as an accessible reference hub for both pharmacy students and practicing healthcare professionals.",
    image: image2,
    link: "https://pharmasharp.wordpress.com/",
    isInternal: false,
    ctaLabel: "View Preview Status"
  }
]