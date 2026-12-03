/* eslint-disable @next/next/no-img-element */
import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { DATA } from "@/data/resume";
import Link from "next/link";
import ProjectsSection from "@/components/section/projects-section";
import { ArrowUpRight, Award, Trophy, GraduationCap, BookOpen } from "lucide-react";
import { SectionPill } from "@/components/section-pill";
import { SkillChipIcon } from "@/components/skill-chip-icon";

const BLUR_FADE_DELAY = 0.04;

function SectionTitle({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <BlurFade delay={delay}>
      <h2 className="text-xl font-bold">{children}</h2>
    </BlurFade>
  );
}

export default function Page() {
  return (
    <main className="min-h-dvh flex flex-col gap-14 relative">
      {/* Hero */}
      <section id="hero">
        <div className="w-full flex md:justify-center">
          <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-8 md:w-fit">
            <BlurFade delay={BLUR_FADE_DELAY} className="shrink-0">
              <Avatar className="size-24 md:size-28 border rounded-full shadow-lg ring-4 ring-muted">
                <AvatarImage alt={DATA.name} src={DATA.avatarUrl} />
                <AvatarFallback>{DATA.initials}</AvatarFallback>
              </Avatar>
            </BlurFade>
            <div className="gap-4 flex flex-col min-w-0">
              <BlurFadeText
                delay={BLUR_FADE_DELAY}
                className="text-2xl font-semibold tracking-tighter sm:text-3xl lg:text-4xl"
                yOffset={8}
                text={`안녕하세요, ${DATA.name}입니다`}
              />
              <BlurFade delay={BLUR_FADE_DELAY * 1.5}>
                <p className="text-muted-foreground md:text-lg whitespace-pre-line leading-relaxed">
                  {DATA.description}
                </p>
              </BlurFade>
              <BlurFade delay={BLUR_FADE_DELAY * 2}>
                <div className="flex flex-wrap lg:flex-nowrap gap-1.5">
                  {DATA.heroSkills.map((skill) => (
                    <span
                      key={skill}
                      className="shrink-0 h-7 px-2.5 gap-1.5 text-xs sm:text-[13px] inline-flex items-center rounded-lg border border-border bg-background text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
                    >
                      <SkillChipIcon name={skill} />
                      {skill}
                    </span>
                  ))}
                </div>
              </BlurFade>
            </div>
          </div>
        </div>
      </section>

      {/* About Me */}
      <div id="about" className="mt-12 scroll-mt-24">
        <BlurFade delay={BLUR_FADE_DELAY * 4}>
          <SectionPill label="About Me" />
        </BlurFade>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-14 w-full">
        {/* Education & Training */}
        <section id="education">
          <div className="flex min-h-0 flex-col gap-y-6">
            <SectionTitle delay={BLUR_FADE_DELAY * 5}>Education & Training</SectionTitle>
            <div className="flex flex-col gap-6">
              {DATA.education.map((education, index) => (
                <BlurFade key={education.school} delay={BLUR_FADE_DELAY * 6 + index * 0.05}>
                  <div className="flex items-center gap-x-3 justify-between">
                    <div className="flex items-center gap-x-3 flex-1 min-w-0">
                      <div className={`size-8 md:size-10 border rounded-full shadow ring-2 flex-none flex items-center justify-center ${education.type === "university" ? "bg-violet-50 ring-violet-100 border-violet-200 dark:bg-violet-950 dark:ring-violet-900" : "bg-blue-50 ring-blue-100 border-blue-200 dark:bg-blue-950 dark:ring-blue-900"}`}>
                        {education.type === "university" ? (
                          <GraduationCap className="size-4 md:size-5 text-violet-600 dark:text-violet-400" />
                        ) : (
                          <BookOpen className="size-4 md:size-5 text-blue-600 dark:text-blue-400" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                        <div className="font-semibold leading-none">{education.school}</div>
                        <div className="text-sm text-muted-foreground">{education.degree}</div>
                      </div>
                    </div>
                    <div className="text-xs tabular-nums text-muted-foreground text-right flex-none">
                      {education.start} - {education.end}
                    </div>
                  </div>
                </BlurFade>
              ))}
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section id="certifications">
          <div className="flex min-h-0 flex-col gap-y-6">
            <SectionTitle delay={BLUR_FADE_DELAY * 7}>Certifications & Awards</SectionTitle>
            <div className="flex flex-col gap-6">
              {DATA.certifications.map((cert, index) => {
                const inner = (
                  <div className="flex items-center gap-x-3 justify-between group">
                    <div className="flex items-center gap-x-3 flex-1 min-w-0">
                      <div className="size-8 md:size-10 border border-emerald-200 rounded-full shadow ring-2 ring-emerald-100 bg-emerald-50 dark:bg-emerald-950 dark:ring-emerald-900 flex-none flex items-center justify-center">
                        <Award className="size-4 md:size-5 text-emerald-600 dark:text-emerald-400" />
                      </div>
                      <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                        <div className="font-semibold leading-none flex items-center gap-2">
                          {cert.name}
                          {cert.href && (
                            <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" aria-hidden />
                          )}
                        </div>
                        <div className="text-sm text-muted-foreground">{cert.issuer}</div>
                      </div>
                    </div>
                    <div className="text-xs tabular-nums text-muted-foreground flex-none">{cert.date}</div>
                  </div>
                );
                return (
                  <BlurFade key={cert.name} delay={BLUR_FADE_DELAY * 8 + index * 0.05}>
                    {cert.href ? (
                      <Link href={cert.href} target="_blank" rel="noopener noreferrer">
                        {inner}
                      </Link>
                    ) : (
                      inner
                    )}
                  </BlurFade>
                );
              })}
              {DATA.awards.map((award, index) => (
                <BlurFade key={award.name} delay={BLUR_FADE_DELAY * 8.5 + index * 0.05}>
                  <div className="flex items-center gap-x-3 justify-between">
                    <div className="flex items-center gap-x-3 flex-1 min-w-0">
                      <div className="size-8 md:size-10 border border-amber-200 rounded-full shadow ring-2 ring-amber-100 bg-amber-50 dark:bg-amber-950 dark:ring-amber-900 flex-none flex items-center justify-center">
                        <Trophy className="size-4 md:size-5 text-amber-500 dark:text-amber-400" />
                      </div>
                      <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                        <div className="font-semibold leading-none">{award.name}</div>
                        <div className="text-sm text-muted-foreground">{award.issuer}</div>
                      </div>
                    </div>
                    <div className="text-xs tabular-nums text-muted-foreground flex-none">{award.date}</div>
                  </div>
                </BlurFade>
              ))}
            </div>
          </div>
        </section>
      </div>

      <section id="projects" className="mt-12 scroll-mt-24">
        <BlurFade delay={BLUR_FADE_DELAY * 11}>
          <ProjectsSection />
        </BlurFade>
      </section>
    </main>
  );
}
