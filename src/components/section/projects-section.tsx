import BlurFade from "@/components/magicui/blur-fade";
import { ProjectCard } from "@/components/project-card";
import { allProjects } from "content-collections";

const BLUR_FADE_DELAY = 0.04;

export default function ProjectsSection() {
  const projects = [...allProjects].sort((a, b) => a.order - b.order);
  return (
    <div className="flex min-h-0 flex-col gap-y-8">
      <div className="flex flex-col gap-y-4 items-center justify-center">
        <div className="flex items-center w-full">
          <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
          <div className="border bg-primary z-10 rounded-xl px-4 py-1">
            <span className="text-background text-sm font-medium">Projects</span>
          </div>
          <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
        </div>
        <div className="flex flex-col gap-y-3 items-center justify-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">What I&apos;ve Built</h2>
          <p className="text-muted-foreground text-balance text-center">
            구축하고 운영하면서 부딪힌 문제와 해결 과정을 정리했습니다. 카드를 누르면 아키텍처와 트러블슈팅을 볼 수 있어요.
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 max-w-[800px] mx-auto auto-rows-fr">
        {projects.map((p, id) => (
          <BlurFade key={p.slug} delay={BLUR_FADE_DELAY * 12 + id * 0.05} className="h-full">
            <ProjectCard
              slug={p.slug}
              title={p.title}
              summary={p.summary}
              period={p.period}
              team={p.team}
              role={p.role}
              highlight={p.highlight}
              tags={p.tags}
              image={p.image}
            />
          </BlurFade>
        ))}
      </div>
    </div>
  );
}
