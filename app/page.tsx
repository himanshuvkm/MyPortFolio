import { Geist } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, RadioTower } from "lucide-react";
import Hero from "./_components/hero";
import OpenSourceContribution from "./_components/contribution";
import GitHubActivity from "./_components/github-activity";
import Skills from "./_components/skill";
import { projects } from "./Projects/projects";
import Footer from "./_components/footer";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

const highlights = [
  {
    project: projects[0],
    name: "SnapURL",
    summary: "I cut redirect latency from about 70 ms for a database lookup to under 10 ms on Redis cache hits. The service also tracks clicks and limits requests per IP.",
  },
  {
    project: projects[1],
    name: "Braid",
    summary: "I built a collaborative editor with a custom RGA-based CRDT. It queues edits offline and merges them when the WebSocket reconnects.",
  },
];

export default function Home() {
  return (
    <main className={`${geist.variable} portfolio flex flex-col gap-12`}>
      <Hero />
      <section id="experience" className="scroll-mt-6">
        <h2>Experience</h2>
        <article className="mt-4 rounded-2xl border bg-card p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-teal-600/10 text-teal-800 dark:text-teal-300">
              <RadioTower size={23} />
            </span>
            <div className="flex flex-1 flex-wrap items-baseline justify-between gap-x-3">
              <div>
                <h3 className="font-sans font-semibold">Engineering Intern</h3>
                <p className="text-foreground/75">AarogyalinQ Private Limited</p>
              </div>
              <p className="font-mono text-xs text-foreground/70">Jun – Jul 2026 · Delhi</p>
            </div>
          </div>
          <ul className="my-5 list-disc pl-5 marker:text-teal-600 space-y-2 text-foreground/80 leading-relaxed">
            <li>Built REST APIs and event processing workflows for DigiMitra, an AI surveillance platform. Tested the endpoints with Postman.</li>
            <li>Created an interactive Leaflet map so operators could find cameras by location, monitor live feeds and navigate to camera sites.</li>
          </ul>
          <ul className="flex flex-wrap gap-2 font-mono text-xs">
            {["Node.js", "Express.js", "Leaflet", "Postman"].map(tool =>
              <li key={tool} className="rounded-md bg-muted px-2 py-1 border">{tool}</li>
            )}
          </ul>
        </article>
      </section>
      <section id="projects" className="scroll-mt-6">
        <div className="mb-4 flex items-baseline justify-between">
          <h2>Selected projects</h2>
          <Link href="/Projects" className="font-sans text-sm">View all →</Link>
        </div>
        <div className="grid sm:grid-cols-2 gap-5">
          {highlights.map(({ project, name, summary }) => (
            <article key={name} className="flex flex-col rounded-2xl border overflow-hidden bg-card">
              <a href={project.demo} className="overflow-hidden">
                <Image src={project.image} alt={`Try ${name}`} sizes="(min-width: 640px) 375px, 100vw"
                  className="aspect-video object-cover object-top motion-safe:transition-transform hover:scale-105" />
              </a>
              <div className="flex flex-1 flex-col p-5 gap-3">
                <h3 className="text-xl font-semibold tracking-tight">{name}</h3>
                <p className="text-foreground/75 leading-relaxed">{summary}</p>
                <div className="mt-auto flex gap-5 font-sans text-sm font-medium">
                  <a className="flex items-center gap-1" href={project.demo}>Live demo <ArrowUpRight size={15} /></a>
                  <a href={project.link}>GitHub</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <OpenSourceContribution />
      <Skills />
      <section>
        <h2>Education</h2>
        <p className="mt-4 text-xl">Maharaja Agrasen Institute of Technology</p>
        <p className="text-foreground/75">B.Tech in Computer Science and Engineering · CGPA 9.2/10</p>
        <p className="mt-2 text-xs font-mono">Aug 2024 – Present</p>
      </section>
      <GitHubActivity />
      <Footer />
    </main>
  );
}
