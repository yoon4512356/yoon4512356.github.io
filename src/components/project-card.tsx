/* eslint-disable @next/next/no-img-element */
import { ArrowRight, CalendarDays, UserRound } from "lucide-react";
import Link from "next/link";

interface Props {
  slug: string;
  title: string;
  category: string;
  summary: string;
  period: string;
  team: string;
  role: string;
  tags: readonly string[];
  image?: string;
}

export function ProjectCard({ slug, title, category, summary, period, team, role, tags, image }: Props) {
  return (
    <div className="flex flex-col h-full border border-border rounded-2xl overflow-hidden bg-background shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
      {image && <img src={image} alt={title} className="w-full h-40 object-cover border-b" />}
      <div className="p-6 flex flex-col gap-3 flex-1">
        <span className="text-xs font-bold uppercase tracking-wide text-blue-600 dark:text-blue-400">
          {category} (팀 {team})
        </span>
        <h3 className="text-lg font-bold leading-snug">{title}</h3>
        <div className="flex flex-col gap-1 text-sm text-muted-foreground">
          <span className="flex items-start gap-1.5">
            <UserRound className="size-4 mt-0.5 shrink-0" />
            {role}
          </span>
          <span className="flex items-center gap-1.5">
            <CalendarDays className="size-4 shrink-0" />
            {period}
          </span>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground text-pretty flex-1">{summary}</p>
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-semibold px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
        <Link
          href={`/projects/${slug}/`}
          className="mt-3 h-11 inline-flex items-center justify-center gap-1.5 rounded-xl border border-border text-sm font-semibold hover:bg-muted transition-colors"
        >
          자세히 보기 <ArrowRight className="size-4" />
        </Link>
      </div>
    </div>
  );
}
