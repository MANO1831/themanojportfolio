import type { StaticImageData } from "next/image";
import cantraImage from "../../Assets/cantra.png";
import threeDotsImage from "../../Assets/3dots.jpg";
import websiteImage from "../../Assets/Website.png";
import fitnessImage from "../../Assets/Fitness.png";
import uiCaseStudyImage from "../../Assets/UI-Case-study.png";
import logoOverviewImage from "../../Assets/Logo.png";

export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  image: StaticImageData;
  background: string;
  summary: string;
  headline: string;
  description: string;
  story: {
    challenge: string;
    approach: string;
    outcome: string;
  };
  details: { label: string; value: string }[];
  principles?: string[];
};

export const projects: Project[] = [
  {
    slug: "cantra",
    title: "Cantra Branding",
    category: "Brand design",
    year: "2026",
    image: cantraImage,
    background: "from-zinc-900 to-zinc-700",
    summary: "A care-focused brand built around one promise: a better way to manage care is coming.",
    headline: "Built to support care.",
    description:
      "Cantra is introduced through a clear, confident identity and a launch message focused on improving how care is managed. The presentation brings the brand promise and its guiding values together in one visual story.",
    story: {
      challenge:
        "Translate Cantra’s care-focused promise into a clear and credible visual introduction.",
      approach:
        "Combine a confident identity, a direct launch message, and a set of guiding values in one cohesive presentation.",
      outcome:
        "A focused brand story that presents Cantra as a thoughtful, customer-centered approach to managing care.",
    },
    details: [
      { label: "Client", value: "Cantra" },
      { label: "Focus", value: "Brand identity & launch presentation" },
      { label: "Year", value: "2026" },
    ],
    principles: [
      "Product delivery excellence",
      "Customer-centric solutions",
      "Faster time to market",
      "Quality and operational efficiency",
      "Innovation and continuous improvement",
    ],
  },
  {
    slug: "website-design",
    title: "Website Design",
    category: "Web design",
    year: "2026",
    image: websiteImage,
    background: "from-amber-900 to-stone-900",
    summary: "A website design project presented through its visual direction and finished design.",
    headline: "A considered digital experience.",
    description:
      "This project focuses on the website as a complete visual experience, bringing its layout, imagery, and interface into a cohesive presentation.",
    story: {
      challenge:
        "Present the website as a complete experience rather than a collection of separate screens.",
      approach:
        "Bring layout, imagery, typography, and interface decisions together in a consistent visual direction.",
      outcome:
        "A cohesive website design that communicates the intended look, flow, and digital character.",
    },
    details: [
      { label: "Focus", value: "Website design" },
      { label: "Discipline", value: "Digital design" },
      { label: "Year", value: "2026" },
    ],
  },
  {
    slug: "fitness-application",
    title: "Fitness Application",
    category: "Product design",
    year: "2026",
    image: fitnessImage,
    background: "from-neutral-900 to-black",
    summary: "A fitness application concept presented through its product interface and visual design.",
    headline: "Designed around movement.",
    description:
      "The fitness application brings its product experience into focus through an interface designed to make the app feel clear, engaging, and easy to explore.",
    story: {
      challenge:
        "Make a fitness product feel clear and motivating while keeping its interface easy to explore.",
      approach:
        "Shape the product experience around focused interface hierarchy, engaging visuals, and a consistent design language.",
      outcome:
        "A polished application concept that presents the product experience with clarity and energy.",
    },
    details: [
      { label: "Focus", value: "Fitness application" },
      { label: "Discipline", value: "Product design" },
      { label: "Year", value: "2026" },
    ],
  },
  {
    slug: "ui-case-study",
    title: "UI Case Study",
    category: "Interface design",
    year: "2026",
    image: uiCaseStudyImage,
    background: "from-indigo-950 to-slate-900",
    summary: "An interface design project documented as a visual case study.",
    headline: "A closer look at the interface.",
    description:
      "This case study presents the interface as a complete system, highlighting the visual decisions and details that shape the final experience.",
    story: {
      challenge:
        "Document an interface in a way that makes its visual decisions and system logic easy to understand.",
      approach:
        "Present the interface through a focused case-study structure that connects individual details to the overall experience.",
      outcome:
        "A clear visual narrative that explains how the interface comes together as a complete system.",
    },
    details: [
      { label: "Focus", value: "UI case study" },
      { label: "Discipline", value: "Interface design" },
      { label: "Year", value: "2026" },
    ],
  },
  {
    slug: "logo-overview",
    title: "Logo Overview",
    category: "Logo design",
    year: "2026",
    image: logoOverviewImage,
    background: "from-stone-800 to-stone-950",
    summary: "A logo design overview showcasing the identity and its visual presentation.",
    headline: "An identity in focus.",
    description:
      "This project brings a logo identity into focus through a concise visual overview of the mark and its presentation.",
    story: {
      challenge:
        "Present the logo identity clearly without losing the character of the mark.",
      approach:
        "Use a concise visual overview to show the logo, its treatment, and its place in a consistent presentation.",
      outcome:
        "A focused identity overview that gives the logo a clear and memorable visual context.",
    },
    details: [
      { label: "Focus", value: "Logo overview" },
      { label: "Discipline", value: "Identity design" },
      { label: "Year", value: "2026" },
    ],
  },
  {
    slug: "3dots-branding",
    title: "3dots Branding",
    category: "Brand design",
    year: "2026",
    image: threeDotsImage,
    background: "from-teal-900 to-stone-900",
    summary: "A branding project for 3dots, presented through its visual identity.",
    headline: "A brand brought to life.",
    description:
      "This project presents the 3dots brand through a focused visual treatment, giving the identity a clear and memorable presence.",
    story: {
      challenge:
        "Give the 3dots identity a clear and memorable visual presence.",
      approach:
        "Build a focused brand presentation around the mark, visual treatment, and consistent identity language.",
      outcome:
        "A cohesive branding presentation that makes the 3dots identity easy to recognize and understand.",
    },
    details: [
      { label: "Focus", value: "3dots branding" },
      { label: "Discipline", value: "Brand design" },
      { label: "Year", value: "2026" },
    ],
  },
];
