import Image from "next/image";
import Link from "next/link";
import { formatLength, type Tutorial, tutorialPath } from "@/content/tutorials";

export function TutorialCard({ tutorial, compact }: { tutorial: Tutorial; compact?: boolean }) {
  return (
    <Link href={tutorialPath(tutorial)} className="group block">
      <div className="relative overflow-hidden rounded-sm bg-screen">
        <Image
          src={tutorial.poster}
          alt=""
          width={1280}
          height={720}
          sizes={compact ? "(min-width: 1024px) 280px, 50vw" : "(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"}
          className="h-auto w-full transition-opacity group-hover:opacity-90"
        />
        <span className="absolute right-2 top-2 rounded-sm bg-black/75 px-1.5 py-0.5 font-mono text-xs text-white">
          {formatLength(tutorial.seconds)}
        </span>
      </div>
      <h3 className="display-tight mt-3 text-lg font-semibold group-hover:underline group-hover:decoration-accent group-hover:underline-offset-4">
        {tutorial.workflow}
      </h3>
      {compact ? null : <p className="mt-1 text-[15px] leading-relaxed text-fg-muted">{tutorial.summary}</p>}
    </Link>
  );
}
