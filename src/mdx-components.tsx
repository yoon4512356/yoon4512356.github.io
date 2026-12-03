import { CodeBlock } from "@/components/mdx/code-block";
import { MediaContainer } from "@/components/mdx/media-container";
import type { ComponentProps } from "react";

type CodeProps = ComponentProps<"code"> & {
  "data-language"?: string;
};

export const mdxComponents = {
  MediaContainer,
  pre: (props: ComponentProps<"pre">) => <CodeBlock {...props} />,
  // 이미지를 누르면 원본 크기로 새 탭에서 열림
  img: ({ src, alt, title, ...props }: ComponentProps<"img">) => {
    // ![설명](경로 "wide") 로 쓰면 본문 폭 전체로 크게 표시
    const wide = title === "wide";
    return (
      <a href={typeof src === "string" ? src : undefined} target="_blank" rel="noopener noreferrer" className={`block not-prose my-8 no-underline ${wide ? "" : "max-w-3xl"}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt ?? ""} loading="lazy" className={`${wide ? "w-full" : "w-auto max-w-full max-h-[520px]"} rounded-lg border bg-white cursor-zoom-in`} {...props} />
        {alt && <span className="block mt-2 text-xs text-muted-foreground">{alt}</span>}
      </a>
    );
  },
  hr: (props: ComponentProps<"hr">) => (
    <div className="my-10 flex w-full items-center" {...props}>
      <div
        className="flex-1 h-px bg-border"
        style={{
          maskImage:
            "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
        }}
      />
    </div>
  ),
  table: (props: ComponentProps<"table">) => (
    <div className="my-6 border border-border rounded-xl overflow-hidden">
      <div className="w-full overflow-x-auto">
        <table
          className="m-0! w-full min-w-full border-separate border-spacing-0"
          {...props}
        />
      </div>
    </div>
  ),
  code: ({ children, ...props }: CodeProps) => {
    if (props["data-language"]) {
      return <code {...props}>{children}</code>;
    }
    return (
      <code
        className="px-1.5 py-0.5 rounded-md bg-muted/60 dark:bg-muted/40 text-sm font-mono text-foreground/90"
        {...props}
      >
        {children}
      </code>
    );
  },
} as const;

