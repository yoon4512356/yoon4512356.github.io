import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { DATA } from "@/data/resume";

export default function ContactSection() {
  const email: string = DATA.contact.email;
  const tel: string = DATA.contact.tel;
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
      <div className="relative flex flex-col items-center gap-5 text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Get in Touch</h2>
        <div className="flex flex-col gap-2 text-sm sm:text-base">
          {tel && (
            <Link href={`tel:${tel.replace(/[^0-9+]/g, "")}`} className="inline-flex items-center gap-2 hover:underline underline-offset-4">
              <Phone className="size-4 text-muted-foreground" />
              {tel}
            </Link>
          )}
          {email && (
            <Link href={`mailto:${email}`} className="inline-flex items-center gap-2 hover:underline underline-offset-4">
              <Mail className="size-4 text-muted-foreground" />
              {email}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
