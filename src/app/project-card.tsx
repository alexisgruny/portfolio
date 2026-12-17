import Image from "next/image";
import type { Dictionary } from "@/i18n";
import { buttonSecondary, GitHubIcon } from "./ui";

type ProjectsDict = Dictionary["projects"];
export type ProjectId = keyof ProjectsDict["items"];

// Non-translated data. Texts live in the dictionaries (projects.items.<id>).
export type Project = {
  id: ProjectId;
  title: string;
  image: string;
  logo: string;
  stack: string[];
  liveUrl: string;
  githubUrl?: string;
};

export function ProjectCard({
  project,
  t,
}: {
  project: Project;
  t: ProjectsDict;
}) {
  const texts = t.items[project.id];
  const host = new URL(project.liveUrl).hostname.replace(/^www\./, "");

  return (
    <article
      aria-labelledby={`project-${project.id}`}
      className="grid grid-cols-1 items-start gap-8 md:grid-cols-2 md:gap-12"
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 shadow-sm">
        <Image
          src={project.image}
          alt={texts.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 480px"
          className="object-cover object-top"
        />
      </div>

      <div>
        <div className="mb-4 flex items-center gap-3">
          <Image
            src={project.logo}
            alt=""
            width={40}
            height={40}
            className="rounded-lg"
          />
          <div>
            <h3
              id={`project-${project.id}`}
              className="text-xl font-semibold text-zinc-900"
            >
              {project.title}
            </h3>
            <p className="text-sm text-zinc-500">{texts.type}</p>
          </div>
        </div>

        <p className="mb-6 text-lg leading-relaxed text-zinc-700">
          {texts.summary}
        </p>

        <dl className="mb-6 space-y-4">
          {texts.details.map(({ label, text }) => (
            <div key={label}>
              <dt className="text-sm font-semibold text-zinc-900">{label}</dt>
              <dd className="mt-1 leading-relaxed text-zinc-600">{text}</dd>
            </div>
          ))}
        </dl>

        <ul className="mb-8 flex flex-wrap gap-2" aria-label="Stack">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-700"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonSecondary}
          >
            {t.visit} <span className="font-normal text-zinc-500">{host}</span>
            <span className="sr-only">{t.newTab}</span>
          </a>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-medium text-zinc-600 hover:text-zinc-900"
            >
              <GitHubIcon className="h-4 w-4" />
              {t.sourceCode}
              <span className="sr-only">{t.newTab}</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
