"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { House } from "lucide-react";

const ITEMS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [active, setActive] = useState<string>(onHome ? "home" : "projects");

  useEffect(() => {
    if (!onHome) {
      setActive("projects");
      return;
    }
    const onScroll = () => {
      const el = document.getElementById("projects");
      if (!el) return;
      const top = el.getBoundingClientRect().top;
      if (top < window.innerHeight * 0.4) setActive("projects");
      else if (window.scrollY > 60) setActive("about");
      else setActive("home");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [onHome]);

  const linkCls = (id: string) =>
    cn(
      "transition-colors",
      active === id ? "text-foreground font-semibold" : "text-muted-foreground hover:text-foreground"
    );

  const goTop = (e: React.MouseEvent) => {
    if (onHome) {
      e.preventDefault();
      window.history.replaceState(null, "", "/");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // 같은 페이지 안에서는 해시 이동을 직접 처리 (같은 링크를 다시 눌러도 항상 해당 섹션으로 이동)
  const goTo = (id: string) => (e: React.MouseEvent) => {
    if (!onHome) return;
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    window.history.replaceState(null, "", `/#${id}`);
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {/* PC: 왼쪽 고정 사이드바 */}
      <nav className="hidden min-[1440px]:flex fixed left-6 top-1/2 -translate-y-1/2 z-50 flex-col gap-1 w-28">
        <Link
          href="/"
          onClick={goTop}
          aria-label="맨 위로"
          className={cn("flex items-center gap-2 py-2 text-sm", linkCls("home"))}
        >
          <span
            className={cn(
              "h-px transition-all",
              active === "home" ? "w-8 bg-foreground" : "w-4 bg-muted-foreground/50"
            )}
          />
          <House className="size-4" strokeWidth={active === "home" ? 2.6 : 2} />
        </Link>
        {ITEMS.map((item) => (
          <Link
            key={item.id}
            href={`/#${item.id}`}
            onClick={goTo(item.id)}
            className={cn("flex items-center gap-2 py-2 text-sm", linkCls(item.id))}
          >
            <span
              className={cn(
                "h-px transition-all",
                active === item.id ? "w-8 bg-foreground" : "w-4 bg-muted-foreground/50"
              )}
            />
            {item.label}
          </Link>
        ))}
      </nav>

      {/* 태블릿 · 모바일: 상단 메뉴 */}
      <nav className="min-[1440px]:hidden sticky top-0 z-50 -mx-6 px-6 py-3 mb-6 bg-background/80 backdrop-blur border-b border-border/60 flex items-center gap-5 text-sm">
        <Link href="/" onClick={goTop} aria-label="맨 위로" className={linkCls("home")}>
          <House className="size-4" strokeWidth={active === "home" ? 2.6 : 2} />
        </Link>
        {ITEMS.map((item) => (
          <Link key={item.id} href={`/#${item.id}`} onClick={goTo(item.id)} className={linkCls(item.id)}>
            {item.label}
          </Link>
        ))}
      </nav>
    </>
  );
}
