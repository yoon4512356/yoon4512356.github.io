import Link from "next/link";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { DATA } from "@/data/resume";

export default function ContactSection() {
  const email: string = DATA.contact.email;
  return (
    <div className="border rounded-xl p-10 relative">
      <div className="absolute -top-5 sm:-top-6 border bg-primary z-10 rounded-2xl px-6 py-2 sm:px-8 sm:py-2.5 shadow-sm left-1/2 -translate-x-1/2">
        <span className="text-background text-base sm:text-lg font-semibold tracking-tight">Contact</span>
      </div>
      <div className="absolute inset-0 top-0 left-0 right-0 h-1/2 rounded-xl overflow-hidden">
        <FlickeringGrid
          className="h-full w-full"
          squareSize={2}
          gridGap={2}
          style={{
            maskImage: "linear-gradient(to bottom, black, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
          }}
        />
      </div>
      <div className="relative flex flex-col items-center gap-4 text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Get in Touch</h2>
        <p className="mx-auto max-w-lg text-muted-foreground text-balance">
          프로젝트 전체 기록은 Notion 포트폴리오에서 더 자세히 보실 수 있습니다.
        </p>
        <div className="flex flex-col sm:flex-row gap-2 text-sm">
          {email && (
            <>
              <Link href={`mailto:${email}`} className="text-blue-500 hover:underline underline-offset-4">
                {email}
              </Link>
              <span className="hidden sm:inline text-muted-foreground">·</span>
            </>
          )}
          <Link
            href={DATA.contact.social.GitHub.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 hover:underline underline-offset-4"
          >
            GitHub
          </Link>
          <span className="hidden sm:inline text-muted-foreground">·</span>
          <Link
            href={DATA.contact.social.Notion.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 hover:underline underline-offset-4"
          >
            Notion 포트폴리오
          </Link>
        </div>
      </div>
    </div>
  );
}
