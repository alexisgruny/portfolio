import Image from "next/image";
import type { Dictionary } from "@/i18n";
import { GitHubIcon } from "./ui";

type ProjectId = keyof Dictionary["projects"]["items"];
type ProjectTexts = Dictionary["projects"]["items"][ProjectId];

export type Project = {
  id: ProjectId;
  title: string;
  stack: string[];
  mockupType: "chalet" | "pokemon";
  liveUrl?: string;
  githubUrl?: string;
};

const IMAGES = {
  chalet: "/DemoChaletJaia.png",
  pokemon: "/pokemonTgcp.png",
} as const;

export function ProjectCard({
  project,
  texts,
  sourceCodeLabel,
}: {
  project: Project;
  texts: ProjectTexts;
  sourceCodeLabel: string;
}) {
  return (
    <article className="group flex flex-col">
      <div className="relative mb-6 aspect-[16/10] overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100">
        <Image
          src={IMAGES[project.mockupType]}
          alt={texts.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, 480px"
          className="object-cover object-top"
        />
      </div>

      <div className="mb-2 flex items-start justify-between gap-4">
        <h3 className="text-xl font-semibold text-zinc-900">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent"
            >
              {project.title}
            </a>
          ) : (
            project.title
          )}
        </h3>
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${sourceCodeLabel} — ${project.title}`}
            className="shrink-0 p-1 text-zinc-500 hover:text-zinc-900"
          >
            <GitHubIcon />
          </a>
        )}
      </div>

      <p className="mb-4 leading-relaxed text-zinc-600">{texts.description}</p>

      <ul className="mt-auto flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <li
            key={tech}
            className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-700"
          >
            {tech}
          </li>
        ))}
      </ul>
    </article>
  );
}
