import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/i18n";
import { ContactForm } from "../contact-form";
import { Navbar } from "../navbar";
import { ProjectCard } from "../project-card";
import type { Project } from "../project-card";
import {
  buttonPrimary,
  buttonSecondary,
  container,
  GitHubIcon,
  SectionHeading,
} from "../ui";

// Only /fr and /en exist; any other first segment is a 404.
export const dynamicParams = false;

// ─── Data (not translated) ────────────────────────────────────────────────────

// Texts (description, image alt) live in the dictionaries, under projects.items.<id>.
const PROJECTS: Project[] = [
  {
    id: "chalet",
    title: "Chalet Site",
    stack: ["Next.js", "TypeScript"],
    mockupType: "chalet",
    liveUrl: "https://chalet-jaia-preview.vercel.app/",
    githubUrl: "https://github.com/alexisgruny/chalet-site",
  },
  {
    id: "pokemon",
    title: "Pokemon TCG",
    stack: ["React", "Node.js"],
    mockupType: "pokemon",
    liveUrl: "https://pokemonpockettrade.vercel.app/",
    githubUrl: "https://github.com/alexisgruny/Pokemon-tcg-test",
  },
];

const STACK = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "PostgreSQL",
  "Prisma",
  "Tailwind CSS",
  "PHP / Symfony",
];

const CONTACT = {
  email: "alexisgc.dev@gmail.com",
  github: "https://github.com/alexisgruny",
  malt: "https://www.malt.fr/profile/alexisgruny",
};

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <>
      <Navbar lang={lang} t={t.nav} />

      <main>
        {/* ── Hero ── */}
        <section id="top" className="pb-24 pt-20 sm:pb-36 sm:pt-32">
          <div className={container}>
            <p className="mb-6 text-sm font-semibold uppercase tracking-widest text-accent">
              {t.hero.role}
            </p>
            <h1 className="text-5xl font-bold tracking-tight text-zinc-900 sm:text-7xl">
              Alexis Gruny
            </h1>
            <p className="mt-6 max-w-2xl text-xl leading-relaxed text-zinc-600 sm:text-2xl">
              {t.hero.lead}
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a href="#projects" className={buttonPrimary}>
                {t.hero.ctaProjects}
              </a>
              <a href="#contact" className={buttonSecondary}>
                {t.hero.ctaContact}
              </a>
            </div>
            <p className="mt-10 flex items-center gap-2 text-sm text-zinc-500">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-accent"
              />
              {t.hero.available}
            </p>
          </div>
        </section>

        {/* ── Projects ── */}
        <section
          id="projects"
          aria-labelledby="projects-title"
          className="border-t border-zinc-200 py-24 sm:py-32"
        >
          <div className={container}>
            <SectionHeading
              id="projects-title"
              eyebrow={t.projects.eyebrow}
              title={t.projects.title}
            />
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              {PROJECTS.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  texts={t.projects.items[project.id]}
                  sourceCodeLabel={t.projects.sourceCode}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ── About ── */}
        <section
          id="about"
          aria-labelledby="about-title"
          className="border-t border-zinc-200 py-24 sm:py-32"
        >
          <div className={container}>
            <SectionHeading
              id="about-title"
              eyebrow={t.about.eyebrow}
              title={t.about.title}
            />
            <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
              <div className="space-y-5 text-lg leading-relaxed text-zinc-600 md:col-span-2">
                {t.about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <p>{t.about.aside}</p>
              </div>
              <div>
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-zinc-500">
                  {t.about.stackTitle}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {STACK.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-zinc-200 px-3 py-1 text-sm text-zinc-700"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── Contact ── */}
        <section
          id="contact"
          aria-labelledby="contact-title"
          className="border-t border-zinc-200 bg-zinc-50 py-24 sm:py-32"
        >
          <div className={`${container} max-w-2xl`}>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">
              {t.contact.eyebrow}
            </p>
            <h2
              id="contact-title"
              className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl"
            >
              {t.contact.titleStart} {t.contact.titleAccent}
            </h2>
            <p className="mb-10 mt-4 text-lg leading-relaxed text-zinc-600">
              {t.contact.intro}
            </p>
            <ContactForm lang={lang} t={t.form} />
          </div>
        </section>
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-zinc-200 py-10">
        <div
          className={`${container} flex flex-col items-center justify-between gap-4 text-sm text-zinc-500 sm:flex-row`}
        >
          <p>© {new Date().getFullYear()} Alexis Gruny</p>
          <ul
            aria-label={t.footer.socialLinks}
            className="flex flex-wrap items-center justify-center gap-6"
          >
            <li>
              <a
                href={CONTACT.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-zinc-900"
              >
                <GitHubIcon className="h-4 w-4" />
                GitHub
              </a>
            </li>
            <li>
              <a
                href={CONTACT.malt}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-zinc-900"
              >
                Malt
              </a>
            </li>
            <li>
              <a
                href={`mailto:${CONTACT.email}`}
                className="hover:text-zinc-900"
              >
                {CONTACT.email}
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </>
  );
}
