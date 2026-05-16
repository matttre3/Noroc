import { cn } from "@/lib/utils";

type ProgressMeterProps = {
  label: string;
  value: number;
  max?: number;
  color?: string;
};

export function ProgressMeter({ label, value, max = 10, color = "bg-blue" }: ProgressMeterProps) {
  const width = `${Math.min(100, Math.round((value / max) * 100))}%`;

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-[0.68rem] font-black uppercase">
        <span>{label}</span>
        <span>{value}/{max}</span>
      </div>
      <div className="h-4 overflow-hidden rounded-full border-3 border-ink bg-yellow">
        <div className={cn("h-full rounded-r-full", color)} style={{ width }} />
      </div>
    </div>
  );
}
