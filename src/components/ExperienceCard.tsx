import { Link } from "react-router-dom";
import type { CSSProperties } from "react";
import type { Experience } from "@/data/experiences";

export function ExperienceCard({ experience }: { experience: Experience }) {
  const style = {
    "--brand": experience.brand.primary,
    "--brand-2": experience.brand.secondary,
  } as CSSProperties;

  return (
    <Link
      to={`/experiencias/${experience.id}`}
      style={style}
      className="group block overflow-hidden rounded-3xl border border-[hsl(var(--brand)/0.4)] bg-[linear-gradient(135deg,hsl(var(--brand-2)),hsl(var(--brand)))] transition-all duration-500 hover:scale-[1.015] hover:shadow-[0_20px_60px_-15px_hsl(var(--brand)/0.7)]"
    >
      <div className="flex h-72 md:h-96 items-center justify-center bg-[radial-gradient(circle_at_center,hsl(0_0%_100%/0.18),transparent_70%)] p-8">
        <img
          src={experience.logo}
          alt={`Logo ${experience.company}`}
          className="max-h-full max-w-[60%] object-contain drop-shadow-xl transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      <div className="px-8 md:px-16 pb-14 pt-8">
        <div className="relative">
          <div className="absolute left-0 right-0 top-[calc(100%-0.4rem)] h-px bg-[hsl(0_0%_100%/0.5)]" />
          <div
            className="relative grid gap-6"
            style={{ gridTemplateColumns: `repeat(${experience.roles.length}, minmax(0, 1fr))` }}
          >
            {experience.roles.map((role, index) => (
              <div
                key={role.title}
                className={`flex flex-col ${index % 2 === 0 ? "items-end text-right" : "items-start text-left"}`}
                style={{ gridColumnStart: experience.roles.length - index }}
              >
                <span className="font-display text-xl md:text-3xl font-bold text-[hsl(0_0%_100%)]">
                  {role.title}
                </span>
                <span className="mb-3 text-xs font-sans tracking-widest uppercase text-[hsl(0_0%_100%/0.75)]">
                  {role.end && role.end !== "Atual" ? `${role.start} — ${role.end}` : role.start}
                </span>
                <span className="h-3 w-3 rounded-full bg-[hsl(0_0%_100%)] ring-4 ring-[hsl(var(--brand)/0.6)]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
