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
        <div className="relative min-h-[320px]">
          <div className="absolute left-0 right-0 top-1/2 h-px bg-[hsl(0_0%_100%/0.5)]" />
          <div
            className="relative grid min-h-[320px] grid-rows-2 gap-x-10"
            style={{ gridTemplateColumns: `repeat(${experience.roles.length}, minmax(0, 1fr))` }}
          >
            {experience.roles.map((role, index) => (
              <div
                key={role.title}
                className={`flex min-w-0 flex-col ${index % 2 === 0 ? "row-start-1 items-end justify-end text-right pb-3" : "row-start-2 items-start justify-start text-left pt-3"}`}
                style={{
                  gridColumnStart:
                    index % 2 === 0
                      ? experience.roles.length - Math.floor(index / 2)
                      : Math.floor(index / 2) + 1,
                }}
              >
                {index % 2 !== 0 && (
                  <span className="mb-3 h-3 w-3 shrink-0 rounded-full bg-[hsl(0_0%_100%)] ring-4 ring-[hsl(var(--brand)/0.6)]" />
                )}
                <span className="font-display text-xl md:text-3xl font-bold leading-tight text-[hsl(0_0%_100%)]">
                  {role.title}
                </span>
                <span className="mt-2 text-xs font-sans tracking-widest uppercase text-[hsl(0_0%_100%/0.75)]">
                  {role.end && role.end !== "Atual" ? `${role.start} — ${role.end}` : role.start}
                </span>
                {index % 2 === 0 && (
                  <span className="mt-3 h-3 w-3 shrink-0 rounded-full bg-[hsl(0_0%_100%)] ring-4 ring-[hsl(var(--brand)/0.6)]" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
