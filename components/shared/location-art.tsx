import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

type LocationArtProps = {
  title: string;
  eyebrow: string;
  mustDo?: boolean;
  compact?: boolean;
  className?: string;
};

const palettes = [
  { base: "bg-blue text-white", shapeA: "bg-yellow", shapeB: "bg-pink" },
  { base: "bg-yellow text-ink", shapeA: "bg-lime", shapeB: "bg-blue" },
  { base: "bg-orange text-ink", shapeA: "bg-pink", shapeB: "bg-yellow" },
  { base: "bg-lime text-ink", shapeA: "bg-blue", shapeB: "bg-yellow" },
  { base: "bg-pink text-white", shapeA: "bg-yellow", shapeB: "bg-lime" },
  { base: "bg-mint text-ink", shapeA: "bg-orange", shapeB: "bg-blue" }
];

export function LocationArt({
  title,
  eyebrow,
  mustDo,
  compact,
  className
}: LocationArtProps) {
  const palette = palettes[hashText(title) % palettes.length];

  return (
    <div
      className={cn(
        "relative isolate overflow-hidden border-ink",
        palette.base,
        className
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(16,16,16,0.22)_1px,transparent_0)] bg-[size:16px_16px] opacity-50" />
      <div
        className={cn(
          "absolute -right-10 -top-10 size-36 rounded-full border-4 border-ink shadow-brutal-sm",
          palette.shapeA
        )}
      />
      <div
        className={cn(
          "absolute -bottom-12 -left-8 h-28 w-52 rotate-[-10deg] rounded-full border-4 border-ink shadow-brutal-sm",
          palette.shapeB
        )}
      />
      <div className="absolute right-5 top-16 h-20 w-8 rotate-12 rounded-full border-4 border-ink bg-white/80" />

      <div className="absolute right-3 top-3 rounded-full border-3 border-ink bg-paper px-3 py-1 text-[0.62rem] font-black uppercase tracking-widest text-ink shadow-brutal-sm">
        {mustDo ? "★ Must do" : "Roadtrip pick"}
      </div>

      <div className="absolute bottom-3 left-3 right-3">
        <p className="mb-1 flex items-center gap-1 text-[0.62rem] font-black uppercase tracking-widest">
          <Sparkles className="size-3" />
          {eyebrow}
        </p>
        <p
          className={cn(
            "font-display uppercase leading-none tracking-wide drop-shadow-[2px_2px_0_#101010]",
            compact ? "text-3xl" : "text-5xl"
          )}
        >
          {title}
        </p>
      </div>
    </div>
  );
}

function hashText(text: string) {
  return [...text].reduce((hash, char) => hash + char.charCodeAt(0), 0);
}
