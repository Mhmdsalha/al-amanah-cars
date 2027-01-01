"use client";

import { type LucideIcon, CarFront, Handshake, ShieldCheck, Sparkles } from "lucide-react";
import { Reveal } from "@/components/home/reveal";
import { useCountUp } from "@/lib/utils/use-count-up";

type HomepageStat = {
  label: string;
  suffix?: string;
  value: number;
};

type StatsStripProps = {
  stats: HomepageStat[];
};

const statIcons = [CarFront, ShieldCheck, Handshake, Sparkles];
const statTrackWidths = ["88%", "64%", "76%", "58%"];

function StatCard({
  icon: Icon,
  index,
  label,
  suffix,
  value,
}: HomepageStat & {
  icon: LucideIcon;
  index: number;
}) {
  const { ref, value: animatedValue } = useCountUp<HTMLDivElement>(value);

  return (
    <div
      ref={ref}
      className="relative overflow-hidden rounded-[1.85rem] border border-white/10 bg-[linear-gradient(180deg,_rgba(255,255,255,0.05)_0%,_rgba(255,255,255,0.02)_100%)] p-6 text-start backdrop-blur"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(220,38,38,0.14),_transparent_12rem)]" />
      <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent" />

      <div className="relative flex items-start justify-between gap-4">
        <div className="grid gap-4">
          <p className="text-sm font-medium text-body-copy/70">{label}</p>
          <p className="font-heading text-5xl font-bold leading-none text-white md:text-6xl" dir="ltr">
            {animatedValue.toLocaleString("en-US")}
            {suffix ?? ""}
          </p>
          <p className="text-sm text-body-copy/66">مؤشر يعكس حضور المعرض وثقة العملاء</p>
        </div>

        <span className="inline-flex text-red-500">
          <Icon size={30} strokeWidth={1.9} />
        </span>
      </div>

      <div className="relative mt-7 h-1.5 w-full overflow-hidden rounded-full bg-white/8">
        <div
          className="h-full rounded-full bg-[linear-gradient(90deg,_rgba(220,38,38,0.95)_0%,_rgba(255,255,255,0.78)_100%)]"
          style={{ width: statTrackWidths[index % statTrackWidths.length] }}
        />
      </div>
    </div>
  );
}

export function StatsStrip({ stats }: StatsStripProps) {
  return (
    <section className="bg-[linear-gradient(180deg,_#0B1220_0%,_#101A2E_100%)] py-10">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <Reveal>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat, index) => {
              const Icon = statIcons[index % statIcons.length];

              return <StatCard icon={Icon} index={index} key={stat.label} {...stat} />;
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
