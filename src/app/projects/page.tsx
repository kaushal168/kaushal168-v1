import type { Metadata } from "next";
import { Projects } from "@/components/sections/Projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "A comprehensive list of my software engineering projects across AI agents, backend microservices, full-stack web apps, and mobile.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    type: "website",
    url: "https://kaushalbaid.vercel.app/projects",
    siteName: "Kaushal Baid",
    title: "Projects | Kaushal Baid",
    description:
      "Building intelligent, low-latency systems across AI agents, backend microservices, full-stack platforms, and mobile.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects | Kaushal Baid",
    description:
      "Building intelligent, low-latency systems across AI agents, backend microservices, and full-stack platforms.",
  },
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen py-10">
      <Projects />
    </div>
  );
}