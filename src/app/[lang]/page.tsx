import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/i18n";
import type { Dictionary } from "@/i18n";
import { SITE } from "@/site";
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

// Texts (summary, details, image alt) live in the dictionaries, under projects.items.<id>.
const PROJECTS: Project[] = [
  {
    id: "chalet",
    title: "Chalet Jaïa",
    image: "/projects/chalet-jaia.png",
    logo: "/projects/chalet-jaia-logo.png",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Resend"],
    liveUrl: "https://www.chaletjaia.fr",
    githubUrl: "https://github.com/alexisgruny/chalet-site",
  },
  {
    id: "moriwords",
    title: "MoriWords",
    image: "/projects/moriwords.png",
    logo: "/projects/moriwords-logo.png",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS", "Claude API"],
    liveUrl: "https://moriwords.com",
    githubUrl: "https://github.com/alexisgruny/MoriWords",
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

const sectionClass = "screen-section border-t border-zinc-200 py-16 sm:py-24";
const smallHeading =
  "mb-4 text-sm font-semibold uppercase tracking-widest text-zinc-500";

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  // Structured data for search engines (schema.org Person).
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE.name,
    url: `${SITE.url}/${lang}`,
    email: `mailto:${SITE.email}`,
    jobTitle: t.meta.jobTitle,
    description: t.meta.description,
    address: { "@type": "PostalAddress", addressLocality: "Tokyo", addressCountry: "JP" },
    knowsLanguage: ["fr", "en", "ja"],
    knowsAbout: STACK,
    sameAs: [SITE.github, SITE.malt],
  };

  return (
    <>
      <script
        type="application/ld+json"
        // Escape "<" so the JSON can never close the script tag.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar lang={lang} t={t.nav} />

      <main>
        {/* ── Hero ── */}
        <section id="top" className="screen-section py-16 sm:py-24">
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
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />
              {t.hero.available}
            </p>
          </div>
        </section>

        {/* ── Projects ── */}
        <section id="projects" aria-labelledby="projects-title" className={sectionClass}>
          <div className={container}>
            <SectionHeading
              id="projects-title"
              eyebrow={t.projects.eyebrow}
              title={t.projects.title}
            />
            <div className="space-y-20 sm:space-y-28">
              {PROJECTS.map((project) => (
                <ProjectCard key={project.id} project={project} t={t.projects} />
              ))}
            </div>
          </div>
        </section>

        {/* ── Services ── */}
        <section id="services" aria-labelledby="services-title" className={sectionClass}>
          <div className={container}>
            <SectionHeading
              id="services-title"
              eyebrow={t.services.eyebrow}
              title={t.services.title}
            />
            <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {t.services.items.map((service) => (
                <li key={service.title}>
                  <ServiceCard
                    service={service}
                    exampleLabel={t.services.exampleLabel}
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── About ── */}
        <section id="about" aria-labelledby="about-title" className={sectionClass}>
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
              </div>
              <div className="space-y-10">
                <div>
                  <h3 className={smallHeading}>{t.about.stackTitle}</h3>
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
                <div>
                  <h3 className={smallHeading}>{t.about.languagesTitle}</h3>
                  <ul className="space-y-2 text-zinc-700">
                    {t.about.languages.map((language) => (
                      <li key={language}>{language}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Contact ── */}
        <section
          id="contact"
          aria-labelledby="contact-title"
          className={`${sectionClass} bg-zinc-50`}
        >
          <div className={`${container} grid grid-cols-1 gap-12 md:grid-cols-5`}>
            <div className="md:col-span-2">
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">
                {t.contact.eyebrow}
              </p>
              <h2
                id="contact-title"
                className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl"
              >
                {t.contact.title}
              </h2>
              <p className="mb-10 mt-4 text-lg leading-relaxed text-zinc-600">
                {t.contact.intro}
              </p>
              <h3 className={smallHeading}>{t.contact.directTitle}</h3>
              <ContactLinks />
              <p className="mt-8 text-sm text-zinc-500">{t.contact.location}</p>
            </div>
            <div className="md:col-span-3">
              <ContactForm lang={lang} t={t.form} />
            </div>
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
              <a href={SITE.github} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900">
                GitHub
              </a>
            </li>
            <li>
              <a href={SITE.malt} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900">
                Malt
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className="hover:text-zinc-900">
                {SITE.email}
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </>
  );
}

// ─── Sections pieces ──────────────────────────────────────────────────────────

function ServiceCard({
  service,
  exampleLabel,
}: {
  service: Dictionary["services"]["items"][number];
  exampleLabel: string;
}) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-zinc-200 p-6 sm:p-8">
      <h3 className="mb-3 text-xl font-semibold text-zinc-900">{service.title}</h3>
      <p className="mb-6 leading-relaxed text-zinc-600">{service.text}</p>
      <ul className="mb-6 space-y-3 text-zinc-700">
        {service.points.map((point) => (
          <li key={point} className="flex gap-3">
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="mt-0.5 h-5 w-5 shrink-0 text-accent"
            >
              <path
                fillRule="evenodd"
                d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
                clipRule="evenodd"
              />
            </svg>
            {point}
          </li>
        ))}
      </ul>
      <p className="mt-auto border-t border-zinc-200 pt-4 text-sm text-zinc-500">
        {exampleLabel}{" "}
        <a href="#projects" className="font-medium text-accent hover:text-accent-hover">
          {service.example}
        </a>
      </p>
    </div>
  );
}

function ContactLinks() {
  const linkClass =
    "flex items-center gap-3 text-zinc-700 transition-colors hover:text-accent";
  return (
    <ul className="space-y-3">
      <li>
        <a href={`mailto:${SITE.email}`} className={`${linkClass} font-medium`}>
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5 text-zinc-400">
            <path d="M3 4a2 2 0 0 0-2 2v1.161l8.441 4.221a1.25 1.25 0 0 0 1.118 0L19 7.162V6a2 2 0 0 0-2-2H3Z" />
            <path d="m19 8.839-7.77 3.885a2.75 2.75 0 0 1-2.46 0L1 8.839V14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.839Z" />
          </svg>
          {SITE.email}
        </a>
      </li>
      <li>
        <a href={SITE.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
          <GitHubIcon className="h-5 w-5 text-zinc-400" />
          github.com/alexisgruny
        </a>
      </li>
      <li>
        <a href={SITE.malt} target="_blank" rel="noopener noreferrer" className={linkClass}>
          <span aria-hidden="true" className="flex h-5 w-5 items-center justify-center rounded bg-zinc-400 text-[11px] font-bold text-white">
            M
          </span>
          Malt
        </a>
      </li>
    </ul>
  );
}
