/* eslint-disable @next/next/no-img-element */
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, CalendarDays, Globe, UserRound } from "lucide-react";
import { formatRole } from "@/lib/utils";
import Link from "next/link";

interface Props {
  slug: string;
  title: string;
  category: string;
  summary: string;
  period: string;
  team: string;
  role: string;
  highlight?: string;
  tags: readonly string[];
  image?: string;
  demo?: string;
}

export function ProjectCard({ slug, title, category, summary, period, team, role, highlight, tags, image, demo }: Props) {
  return (
    <div className="group relative flex flex-col h-full border border-border rounded-xl overflow-hidden hover:ring-2 hover:ring-muted transition-all duration-200">
      <Link href={`/projects/${slug}/`} className="absolute inset-0 z-0" aria-label={`${title} 자세히 보기`} />
      <div className="relative shrink-0">
        {image ? (
          <img src={image} alt={title} className="w-full h-44 object-contain bg-white p-2 border-b" />
        ) : (
          <div className="w-full h-44 bg-muted flex items-center justify-center text-xs font-mono text-muted-foreground">
            {"// architecture diagram"}
          </div>
        )}
      </div>
      <div className="p-6 flex flex-col gap-3.5 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-1.5 mb-0.5">
              <span className="w-fit rounded-md bg-foreground text-background text-xs font-bold px-2.5 py-1">{category}</span>
              {demo && (
                <a
                  href={demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative z-10 inline-flex items-center gap-1 rounded-md bg-foreground text-background text-xs font-bold px-2.5 py-1 hover:opacity-80 transition-opacity"
                >
                  <Globe className="size-3.5" />
                  Website
                </a>
              )}
            </div>
            <h3 className="text-lg font-bold leading-snug">{title}</h3>
            <div className="flex flex-col gap-1 pt-0.5 text-sm text-muted-foreground">
              <span className="flex items-start gap-1.5">
                <UserRound className="size-4 mt-0.5 shrink-0" />
                <span className="whitespace-pre-line">{formatRole(role, team)}</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CalendarDays className="size-4 shrink-0" />
                {period}
              </span>
            </div>
          </div>
          <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground group-hover:text-foreground transition-colors" aria-hidden />
        </div>
        <p className="text-[15px] leading-relaxed text-muted-foreground text-pretty">{summary}</p>
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <Badge key={tag} className="text-xs font-semibold border border-border h-7 w-fit px-2.5" variant="outline">
                {tag}
              </Badge>
            ))}
          </div>
        )}
        <span className="mt-auto pt-1 text-sm font-semibold text-muted-foreground group-hover:text-foreground transition-colors">
          자세히 보기 →
        </span>
      </div>
    </div>
  );
}
