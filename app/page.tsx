import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronRight, RadioTower } from "lucide-react";
import {
  Accordion,
  AccordionButton,
  AccordionItem,
  AccordionPanel,
} from "@/components/animate-ui/components/headless/accordion";
import Hero from "./_components/hero";
import OpenSourceContribution from "./_components/contribution";
import GitHubActivity from "./_components/github-activity";
import Skills from "./_components/skill";
import { projects } from "./Projects/projects";
import Footer from "./_components/footer";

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
    <main className="portfolio flex flex-col gap-12">
      <Hero />
      <section id="experience" className="scroll-mt-6 space-y-4">
        <h2>Experience</h2>
        <Accordion>
          <AccordionItem>
            <AccordionButton showArrow={false} className="group items-center gap-2">
              <span className="flex items-center gap-2 text-lg text-[var(--graytext)]">
                <span>AarogyalinQ<span className="sr-only sm:not-sr-only"> Private Limited</span></span>
                <ChevronRight aria-hidden="true" className="size-4 shrink-0 transition-transform group-data-open:rotate-90" />
              </span>
              <span className="whitespace-nowrap font-mono text-xs text-foreground/70">
                Jun – Jul 2026
              </span>
            </AccordionButton>
            <AccordionPanel>
              <div className="space-y-3 pt-1 text-sm text-[var(--graytext)]">
                <div className="flex flex-wrap items-center gap-2">
                  <RadioTower size={20} aria-hidden="true" />
                  <strong>Engineering Intern</strong>
                  <span className="font-mono text-xs text-foreground/70">
                    Delhi
                  </span>
                </div>
                <div className="space-y-2 pl-7 leading-relaxed">
                  <p>
                    Built REST APIs and event processing workflows for DigiMitra,
                    an AI surveillance platform. Tested the endpoints with Postman.
                  </p>
                  <p>
                    Created an interactive Leaflet map so operators could find
                    cameras by location, monitor live feeds and navigate to camera sites.
                  </p>
                  <ul className="flex flex-wrap gap-2 font-mono text-xs">
                    {["Node.js", "Express.js", "Leaflet", "Postman"].map((tool) => (
                      <li key={tool} className="rounded-md border bg-muted px-2 py-1">
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </AccordionPanel>
          </AccordionItem>
        </Accordion>
      </section>
      <section id="projects" className="scroll-mt-6">
        <div className="mb-4 flex items-baseline justify-between">
          <h2>Selected projects</h2>
          <Link href="/Projects" className="text-sm">View all →</Link>
        </div>
        <div className="grid sm:grid-cols-2 gap-5">
          {highlights.map(({ project, name, summary }) => (
            <article key={name} className="flex flex-col rounded-2xl border overflow-hidden bg-card">
              <a href={project.demo} aria-label={`Open ${name} live demo`} className="overflow-hidden">
                <Image src={project.image} alt={project.imageAlt} sizes="(min-width: 640px) 375px, 100vw"
                  className="aspect-video object-cover object-top motion-safe:transition-transform hover:scale-105" />
              </a>
              <div className="flex flex-1 flex-col p-5 gap-3">
                <h3 className="text-xl font-semibold tracking-tight">{name}</h3>
                <p className="text-foreground/75 leading-relaxed">{summary}</p>
                <div className="mt-auto flex gap-5 text-sm font-medium">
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
