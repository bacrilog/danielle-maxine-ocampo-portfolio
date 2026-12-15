"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Award,
  Download,
  Figma,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { FolderNav, type TabId } from "@/components/FolderNav";
import { JellyfishEmblem } from "@/components/JellyfishEmblem";
import { AmbientJellyfish } from "@/components/AmbientJellyfish";
import { CERTIFICATIONS, PROFILE, PROJECTS, SKILLS } from "@/data/portfolio";

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabId>("about");
  return (
    <div className="min-h-screen bg-transparent text-[var(--text)]">
      <AmbientJellyfish />
      {/* Subtle pastel periwinkle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[420px] bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(204,204,255,0.22),transparent)] dark:bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(204,204,255,0.14),transparent)]"
      />

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[#ccccff]/40 bg-[var(--bg)]/80 backdrop-blur-md dark:border-[#ccccff]/15">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-6 pt-3 sm:px-10">
          <FolderNav activeTab={activeTab} onSelectTab={setActiveTab} />

          <div className="flex items-center gap-3 pb-2.5">
            <a
              href={PROFILE.resumePath}
              download
              className="inline-flex items-center gap-1.5 rounded-full bg-[#8272f0] px-4 py-1.5 text-xs font-medium text-white transition hover:opacity-90 dark:bg-[#d4ccff] dark:text-[#12121e]"
            >
              <Download className="h-3.5 w-3.5" />
              Download Resume
            </a>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 sm:px-10">
        {/* Hero / About Tab */}
        {activeTab === "about" && (
          <>
            <section id="about" className="grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#ccccff]/50 bg-[#ccccff]/15 px-3.5 py-1 text-xs font-medium text-[var(--accent)]">
              <Sparkles className="h-3.5 w-3.5" />
              {PROFILE.availability}
            </div>

            <h1 className="mt-6 font-serif-display font-normal italic leading-[1.02] tracking-normal text-[var(--text)]">
              <span className="block text-2xl sm:text-3xl lg:text-4xl">
                Hi, I&apos;m
              </span>
              <span className="mt-1 block text-5xl text-[#8272f0] dark:text-[#d4ccff] sm:text-7xl lg:text-[5.75rem]">
                Danielle Maxine
                <br />
                P. Ocampo
              </span>
            </h1>

            <p className="mt-5 text-base font-medium text-[var(--text-muted)] sm:text-lg">
              {PROFILE.headline} · {PROFILE.location}
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--text-muted)]">
              {PROFILE.summary}
            </p>

            {/* Editorial stat callouts */}
            <div className="mt-7 grid grid-cols-3 gap-4 border-y border-[var(--border)] py-4">
              <div>
                <p className="text-2xl font-bold tracking-tight text-[var(--text)]">
                  4th
                </p>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  Year BSIT · CIT-U
                </p>
              </div>
              <div>
                <p className="text-2xl font-bold tracking-tight text-[var(--text)]">
                  5+
                </p>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  UI/UX &amp; Dev Projects
                </p>
              </div>
              <div>
                <p className="text-2xl font-bold tracking-tight text-[var(--text)]">
                  OJT 2027
                </p>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  Ready to Intern
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setActiveTab("projects")}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#8272f0] px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90 dark:bg-[#d4ccff] dark:text-[#12121e]"
              >
                View Selected Work
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("contact")}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-medium text-[var(--text)] transition hover:border-[#ccccff]"
              >
                Get in Touch
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <JellyfishEmblem />
          </div>
        </section>
          </>
        )}

        {/* Projects */}
        {activeTab === "projects" && (
        <section id="projects" className="py-12 sm:py-16">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
                Selected Work
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                UI/UX &amp; Development Projects
              </h2>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {PROJECTS.map((project) => (
              <article
                key={project.title}
                className="group flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition hover:border-[#ccccff]/80 hover:shadow-[0_0_0_1px_rgba(204,204,255,0.25)]"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="font-mono text-xs text-[var(--accent)]">
                        {project.category}
                      </span>
                      <h3 className="mt-1 text-2xl font-semibold tracking-tight">
                        {project.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2">
                      {project.figmaUrl && (
                        <a
                          href={project.figmaUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} Figma Prototype`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-muted)] transition hover:border-[#ccccff] hover:text-[var(--accent)]"
                        >
                          <Figma className="h-4 w-4" />
                        </a>
                      )}
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} GitHub Repository`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-muted)] transition hover:border-[#ccccff] hover:text-[var(--accent)]"
                        >
                          <Github className="h-4 w-4" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} Live Demo`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-muted)] transition hover:border-[#ccccff] hover:text-[var(--accent)]"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>

                  <p className="mt-1.5 text-sm font-medium text-[var(--text-muted)]">
                    {project.role}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                    {project.description}
                  </p>

                  <ul className="mt-4 space-y-2 text-sm text-[var(--text-muted)]">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ccccff]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-[var(--border)] pt-4">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full bg-[var(--surface-muted)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-muted)]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
        )}

        {/* About & Education */}
        {activeTab === "about" && (
        <section className="border-t border-[var(--border)] py-12 sm:py-16">
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
            Background
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
            Education &amp; Recognition
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-8">
              <span className="font-mono text-xs text-[var(--accent)]">
                2023 – June 2027 (Expected)
              </span>
              <h3 className="mt-2 text-xl font-semibold sm:text-2xl">
                Cebu Institute of Technology – University
              </h3>
              <p className="mt-1.5 text-sm text-[var(--text-muted)] sm:text-base">
                Bachelor of Science in Information Technology (BSIT) · 4th Year Student
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
                <strong className="text-[var(--text)]">Relevant Coursework:</strong>{" "}
                Human-Computer Interaction (HCI), Systems Integration &amp; Architecture,
                Project Management for IT, Technopreneurship, Platform-Based Development
                (Web &amp; Multimedia), Capstone Project.
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-8">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--accent)]">
                <Award className="h-4 w-4" />
                November 2026
              </div>
              <h3 className="mt-2 text-xl font-semibold sm:text-2xl">
                Best Presenter Award — ICDTE 2026
              </h3>
              <p className="mt-1.5 text-sm text-[var(--text-muted)] sm:text-base">
                International Conference on Digital Technology in Education
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
                Recognized for presentation delivery, visual clarity, and effective
                communication of technology concepts.
              </p>
            </div>
          </div>
        </section>
        )}

        {/* Skills & Certifications */}
        {activeTab === "skills" && (
        <section id="skills" className="py-12 sm:py-16">
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
            Capabilities
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
            Skills &amp; Certifications
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <h3 className="text-sm font-semibold">UI/UX Design</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {SKILLS.uiux.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[#ccccff]/40 bg-[#ccccff]/10 px-3 py-1 text-xs font-medium text-[var(--text)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <h3 className="text-sm font-semibold">Development</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {SKILLS.development.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-[var(--surface-muted)] px-3 py-1 text-xs font-medium text-[var(--text-muted)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <h3 className="text-sm font-semibold">Tools &amp; Workflow</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {SKILLS.tools.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-[var(--surface-muted)] px-3 py-1 text-xs font-medium text-[var(--text-muted)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
            <h3 className="text-sm font-semibold">Certifications</h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.name}
                  className="flex items-center justify-between gap-4 rounded-xl bg-[var(--surface-muted)] px-4 py-3 text-xs"
                >
                  <div>
                    <p className="font-medium text-[var(--text)]">{cert.name}</p>
                    <p className="text-[var(--text-muted)]">{cert.issuer}</p>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] text-[var(--accent)]">
                    {cert.date}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
        )}

        {/* Contact */}
        {activeTab === "contact" && (
        <section id="contact" className="py-12 sm:py-16">
          <div className="rounded-3xl border border-[#ccccff]/40 bg-[var(--surface)] p-8 sm:p-10">
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
              Let&apos;s Connect
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              Looking for a UI/UX or IT OJT Intern?
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-muted)]">
              I&apos;m currently seeking an OJT internship where I can contribute to real
              design and development projects while continuing to learn from an
              experienced team.
            </p>

            <div className="mt-6 flex flex-wrap gap-3 text-sm">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex max-w-full items-center gap-2 rounded-full bg-[#8272f0] px-4 py-2.5 text-xs font-medium text-white transition hover:opacity-90 dark:bg-[#d4ccff] dark:text-[#12121e] sm:px-5 sm:text-sm"
              >
                <Mail className="h-4 w-4 shrink-0" />
                <span className="truncate">{PROFILE.email}</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2.5 font-medium text-[var(--text)] transition hover:border-[#ccccff]"
              >
                <Linkedin className="h-4 w-4 text-[var(--accent)]" />
                LinkedIn
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2.5 font-medium text-[var(--text)] transition hover:border-[#ccccff]"
              >
                <Github className="h-4 w-4 text-[var(--accent)]" />
                GitHub
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-5 text-xs text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
                {PROFILE.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-[var(--accent)]" />
                {PROFILE.phone}
              </span>
            </div>
          </div>
        </section>
        )}
      </main>

      <footer className="border-t border-[var(--border)] py-8 text-center text-xs text-[var(--text-muted)]">
        © {new Date().getFullYear()} {PROFILE.name}. Built with Next.js &amp; Tailwind CSS.
      </footer>
    </div>
  );
}
