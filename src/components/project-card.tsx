/* eslint-disable @next/next/no-img-element */
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, CalendarDays, UserRound, Users } from "lucide-react";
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
}

export function ProjectCard({ slug, title, category, summary, period, team, role, highlight, tags, image }: Props) {
  return (
    <Link
      href={`/projects/${slug}/`}
      className="group flex flex-col h-full border border-border rounded-xl overflow-hidden hover:ring-2 hover:ring-muted transition-all duration-200"
    >
      <div className="relative shrink-0">
        {image ? (
          <img src={image} alt={title} className="w-full h-36 object-cover bg-muted" />
        ) : (
          <div className="w-full h-36 bg-muted flex items-center justify-center text-xs font-mono text-muted-foreground">
            {"// architecture diagram"}
          </div>
        )}
        <div className="absolute top-2 left-2">
          <Badge className="flex items-center gap-1 text-[11px] bg-black text-white">
            <Users className="size-3" />
            팀 {team}
          </Badge>
        </div>
      </div>
      <div className="p-5 flex flex-col gap-3 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-medium text-muted-foreground">{category}</span>
            <h3 className="font-semibold leading-snug">{title}</h3>
            <div className="flex flex-col gap-0.5 pt-0.5 text-xs text-muted-foreground">
              <span className="flex items-start gap-1.5">
                <UserRound className="size-3.5 mt-px shrink-0" />
                {role}
              </span>
              <span className="flex items-center gap-1.5">
                <CalendarDays className="size-3.5 shrink-0" />
                {period}
              </span>
            </div>
          </div>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-foreground transition-colors" aria-hidden />
        </div>
        <p className="text-xs flex-1 leading-relaxed text-muted-foreground text-pretty">{summary}</p>
        {highlight && (
          <p className="text-xs font-medium border-l-2 border-primary pl-2">{highlight}</p>
        )}
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-auto">
            {tags.map((tag) => (
              <Badge key={tag} className="text-[11px] font-medium border border-border h-6 w-fit px-2" variant="outline">
                {tag}
              </Badge>
            ))}
          </div>
        )}
        <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors">
          자세히 보기 →
        </span>
      </div>
    </Link>
  );
}
