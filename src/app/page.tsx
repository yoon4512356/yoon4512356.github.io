/* eslint-disable @next/next/no-img-element */
import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { DATA } from "@/data/resume";
import Link from "next/link";
import ContactSection from "@/components/section/contact-section";
import ProjectsSection from "@/components/section/projects-section";
import { ArrowUpRight, Award, Trophy } from "lucide-react";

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
        <div className="mx-auto w-full max-w-2xl space-y-8">
          <div className="gap-2 gap-y-6 flex flex-col md:flex-row justify-between">
            <div className="gap-3 flex flex-col order-2 md:order-1">
              <BlurFadeText
                delay={BLUR_FADE_DELAY}
                className="text-3xl font-semibold tracking-tighter sm:text-4xl lg:text-5xl"
                yOffset={8}
                text={`안녕하세요, ${DATA.name}입니다`}
              />
              <BlurFadeText
                className="text-sm font-mono text-muted-foreground"
                delay={BLUR_FADE_DELAY}
                text={`// ${DATA.role}`}
              />
              <BlurFadeText
                className="text-muted-foreground max-w-[600px] md:text-lg"
                delay={BLUR_FADE_DELAY}
                text={DATA.description}
              />
              <BlurFade delay={BLUR_FADE_DELAY * 2}>
                <div className="flex gap-2 pt-1">
                  <Link
                    href="#projects"
                    className="h-9 px-4 inline-flex items-center rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
                  >
                    Projects
                  </Link>
                  <Link
                    href={DATA.contact.social.GitHub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-9 px-4 inline-flex items-center gap-1.5 rounded-lg border border-border text-sm font-medium hover:bg-muted transition-colors"
                  >
                    <DATA.contact.social.GitHub.icon className="size-4" />
                    GitHub
                  </Link>
                </div>
              </BlurFade>
            </div>
            <BlurFade delay={BLUR_FADE_DELAY} className="order-1 md:order-2">
              <Avatar className="size-24 md:size-32 border rounded-full shadow-lg ring-4 ring-muted">
                <AvatarImage alt={DATA.name} src={DATA.avatarUrl} />
                <AvatarFallback>{DATA.initials}</AvatarFallback>
              </Avatar>
            </BlurFade>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about">
        <div className="flex min-h-0 flex-col gap-y-4">
          <SectionTitle delay={BLUR_FADE_DELAY * 3}>About</SectionTitle>
          <BlurFade delay={BLUR_FADE_DELAY * 4}>
            <p className="text-pretty leading-relaxed text-muted-foreground">
              {DATA.summary}
            </p>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 4.5}>
            <div className="flex flex-col gap-2 pt-2">
              <span className="text-sm font-semibold">Engineering Focus</span>
              <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                {DATA.focus.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          </BlurFade>
        </div>
      </section>

      {/* Education & Training */}
      <section id="education">
        <div className="flex min-h-0 flex-col gap-y-6">
          <SectionTitle delay={BLUR_FADE_DELAY * 5}>Education & Training</SectionTitle>
          <div className="flex flex-col gap-8">
            {DATA.education.map((education, index) => (
              <BlurFade key={education.school} delay={BLUR_FADE_DELAY * 6 + index * 0.05}>
                <Link
                  href={education.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-x-3 justify-between group"
                >
                  <div className="flex items-center gap-x-3 flex-1 min-w-0">
                    {education.logoUrl ? (
                      <img
                        src={education.logoUrl}
                        alt={education.school}
                        className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border overflow-hidden object-contain flex-none"
                      />
                    ) : (
                      <div className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border bg-muted flex-none" />
                    )}
                    <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                      <div className="font-semibold leading-none flex items-center gap-2">
                        {education.school}
                        <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" aria-hidden />
                      </div>
                      <div className="text-sm text-muted-foreground">{education.degree}</div>
                    </div>
                  </div>
                  <div className="text-xs tabular-nums text-muted-foreground text-right flex-none">
                    {education.start} - {education.end}
                  </div>
                </Link>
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
                    <div className="size-8 md:size-10 border rounded-full shadow ring-2 ring-border bg-muted flex-none flex items-center justify-center">
                      <Award className="size-4 md:size-5 text-muted-foreground" />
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
                    <div className="size-8 md:size-10 border rounded-full shadow ring-2 ring-border bg-muted flex-none flex items-center justify-center">
                      <Trophy className="size-4 md:size-5 text-muted-foreground" />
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

      {/* Skills */}
      <section id="skills">
        <div className="flex min-h-0 flex-col gap-y-5">
          <SectionTitle delay={BLUR_FADE_DELAY * 9}>Skill Set</SectionTitle>
          {DATA.skillGroups.map((group, gi) => (
            <BlurFade key={group.category} delay={BLUR_FADE_DELAY * 10 + gi * 0.05}>
              <div className="flex flex-col gap-2">
                <span className="text-xs font-mono text-muted-foreground">{`// ${group.category}`}</span>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Badge
                      key={item}
                      variant="outline"
                      className="h-7 px-3 text-sm font-medium rounded-lg ring-2 ring-border/20"
                    >
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
            </BlurFade>
          ))}
        </div>
      </section>

      <section id="projects">
        <BlurFade delay={BLUR_FADE_DELAY * 11}>
          <ProjectsSection />
        </BlurFade>
      </section>

      <section id="contact">
        <BlurFade delay={BLUR_FADE_DELAY * 16}>
          <ContactSection />
        </BlurFade>
      </section>
    </main>
  );
}
