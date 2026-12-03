/* eslint-disable @next/next/no-img-element */
import { allProjects } from "content-collections";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXContent } from "@content-collections/mdx/react";
import { mdxComponents } from "@/mdx-components";
import { Badge } from "@/components/ui/badge";
import { Icons } from "@/components/icons";
import Link from "next/link";
import { formatRole } from "@/lib/utils";
import { CalendarDays, ChevronLeft, ChevronRight, UserRound } from "lucide-react";

const sorted = () => [...allProjects].sort((a, b) => a.order - b.order);

export function generateStaticParams() {
  return allProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata | undefined> {
  const { slug } = await params;
  const p = allProjects.find((x) => x.slug === slug);
  if (!p) return undefined;
  return { title: p.title, description: p.summary };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const list = sorted();
  const idx = list.findIndex((p) => p.slug === slug);
  const project = list[idx];
  if (!project) notFound();
  const prev = idx > 0 ? list[idx - 1] : null;
  const next = idx < list.length - 1 ? list[idx + 1] : null;

  return (
    <section id="project">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-8"
      >
        <ChevronLeft className="size-4" /> 프로젝트 목록
      </Link>

      <div className="flex flex-col gap-4 mb-10">
        <span className="w-fit rounded-md bg-foreground text-background text-sm font-semibold px-3 py-1">
          {project.category}
        </span>
        <h1 className="text-4xl font-bold tracking-tighter">{project.title}</h1>
        <div className="flex flex-col gap-1.5 text-lg text-muted-foreground">
          <span className="flex items-start gap-2"><UserRound className="size-5 mt-1 shrink-0" /><span className="whitespace-pre-line">{formatRole(project.role, project.team)}</span></span>
          <span className="flex items-center gap-2"><CalendarDays className="size-5 shrink-0" />{project.period}</span>
        </div>
        <div className="flex flex-wrap gap-2 pt-1">
          {project.tags.map((t) => (
            <Badge key={t} variant="outline" className="text-base font-medium h-9 px-3.5">{t}</Badge>
          ))}
        </div>
        {project.github && (
          <div className="flex gap-2 pt-1">
            {project.github && (
              <Link href={project.github} target="_blank" rel="noopener noreferrer">
                <Badge className="flex items-center gap-1.5 text-xs bg-black text-white">
                  <Icons.github className="size-3" /> Source
                </Badge>
              </Link>
            )}
          </div>
        )}
      </div>


      <article className="prose prose-lg max-w-full text-pretty dark:prose-invert prose-headings:tracking-tight prose-h2:text-3xl prose-h2:font-bold prose-h2:mt-14 prose-h3:text-xl prose-h3:font-bold">
        <MDXContent code={project.mdx} components={mdxComponents} />
      </article>

      <nav className="mt-12 pt-8 border-t grid grid-cols-2 gap-4 text-sm">
        <div>
          {prev && (
            <Link href={`/projects/${prev.slug}/`} className="flex flex-col gap-1 group">
              <span className="text-xs text-muted-foreground flex items-center gap-1"><ChevronLeft className="size-3" /> 이전</span>
              <span className="font-medium group-hover:underline">{prev.title}</span>
            </Link>
          )}
        </div>
        <div className="text-right">
          {next && (
            <Link href={`/projects/${next.slug}/`} className="flex flex-col gap-1 items-end group">
              <span className="text-xs text-muted-foreground flex items-center gap-1">다음 <ChevronRight className="size-3" /></span>
              <span className="font-medium group-hover:underline">{next.title}</span>
            </Link>
          )}
        </div>
      </nav>
    </section>
  );
}
