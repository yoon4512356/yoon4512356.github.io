import BlurFade from "@/components/magicui/blur-fade";
import { ProjectCard } from "@/components/project-card";
import { allProjects } from "content-collections";
import { SectionPill } from "@/components/section-pill";

const BLUR_FADE_DELAY = 0.04;

export default function ProjectsSection() {
  const projects = [...allProjects].sort((a, b) => a.order - b.order);
  return (
    <div className="flex min-h-0 flex-col gap-y-8">
      <SectionPill label="Projects" />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 auto-rows-fr relative left-1/2 -translate-x-1/2 w-[min(1040px,calc(100vw-3rem))]">
        {projects.map((p, id) => (
          <BlurFade key={p.slug} delay={BLUR_FADE_DELAY * 12 + id * 0.05} className="h-full">
            <ProjectCard
              slug={p.slug}
              title={p.title}
              category={p.category}
              summary={p.summary}
              highlight={p.highlight}
              period={p.period}
              team={p.team}
              role={p.role}
              tags={p.tags}
              image={p.image}
              demo={p.demo}
            />
          </BlurFade>
        ))}
      </div>
    </div>
  );
}
