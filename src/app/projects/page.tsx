import ProjectCard from "@/components/project-card";
import { ScrambleText } from "@/components/scramble-text";
import { Metadata } from "next";

const projects = [
    {
        title: "MovieDB API Go",
        description:
            "A fast, scalable movie database API written in Go with RESTful architecture.",
        role: "Creator",
        period: "2025",
        achievements: [
            "Designed a modular API with clean architecture and separation of concerns",
            "Implemented permission-based authentication and rate limiting for API security",
            "Benchmarked API for performance and optimized DB access patterns",
            "Created SMTP server setup for sending email templates",
        ],
        technologies: ["Go", "PostgreSQL", "REST"],
        href: "https://github.com/iiharsha/greenlight-go",
    },
    {
        title: "Bank API Go",
        description:
            "A secure banking system API in Go for handling accounts, transfers, and balances.",
        role: "Creator",
        period: "2025",
        achievements: [
            "Implemented user authentication, secure transactions, and account validations",
            "Followed practices for core banking logic",
            "Structured project with Go modules, interfaces, and custom error handling",
            "Implemented JWT-based authentication and rate limiting for API security",
        ],
        technologies: ["Go", "PostgreSQL", "REST", "JWT"],
        href: "https://github.com/iiharsha/go-jsonapi-bank",
    },
    {
        title: "Recens Store",
        description: "My first fasion brand online shop",
        role: "Creator",
        period: "Jan 2025",
        achievements: [
            "Designed and launched a fully responsive fashion e-commerce platform using Shopify CMS and Next.js",
            "Integrated GraphQL APIs for dynamic product and collection rendering with real-time data updates",
            "Implemented custom components for product filtering, cart management, and checkout flows",
            "Optimized site performance with image lazy loading, static generation, and route-based code splitting",
            "Collaborated with suppliers and designers to align UI/UX with brand identity and shopping behavior",
        ],
        technologies: ["Next.js", "React.js", "GraphQL", "Shopify CMS"],
        href: "https://www.recens.co.in",
    },
    {
        title: "Kite",
        description:
            "A minimal, lightweight text editor built in C for terminal environments.",
        role: "Creator",
        period: "2024",
        achievements: [
            "Built a terminal-based text editor from scratch with keyboard input handling",
            "Handled file I/O, line rendering, and scrolling efficiently using ANSI escape codes",
            "Gained deep understanding of memory management and low-level system programming",
        ],
        technologies: ["C", "Linux", "ANSI Escape Sequences", "Makefile"],
        href: "https://github.com/iiharsha/kite",
    },
    {
        title: "WhatsApp Clone",
        description: "Chat application with AI integrated",
        role: "Creator",
        period: "2024",
        achievements: [
            "Enabled media sending features with chats and groups",
            "Implemented secure authentication using Clerk",
            "Implemented AI chat integration within chats and group chats",
            "Implemented AI image generation within chats and group chats",
        ],
        technologies: ["Next.js", "zustand", "OpenAI-API", "ConvexDB", "Clerk"],
        href: "https://github.com/iiharsha/whatsapp-clone/",
    },
];

export default function ProjectsPage() {
    return (
        <main className="animate-fade-in-up min-h-screen">
            <h1 className="text-4xl font-bold mb-8 text-white">
                <span className="text-accent mr-2">*</span>
                <ScrambleText text="projects" />
            </h1>

            <p className="text-gray-400 mb-12 leading-relaxed">
                A few projects I’ve worked on. I enjoy building scalable systems
                and exploring new technologies in the process.
            </p>

            <div>
                {projects.map((project) => (
                    <ProjectCard key={project.title} {...project} />
                ))}
            </div>

            <div></div>
        </main>
    );
}

export const metadata: Metadata = {
    title: "Projects",
    description: "Some of the projects I've worked on.",
    openGraph: {
        images: [
            {
                url: "https://www.harshavadluri.com/og/home?title=projects",
            },
        ],
    },
};
