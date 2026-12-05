import { Link, useParams } from "react-router-dom";
import type { CSSProperties } from "react";
import { ArrowLeft } from "lucide-react";
import { Layout } from "@/components/Layout";
import { experiences } from "@/data/experiences";
import NotFound from "./NotFound";
import { ParticleNetwork } from "@/components/ParticleNetwork";

const Experience = () => {
  const { id } = useParams();
  const exp = experiences.find((e) => e.id === id);
  if (!exp) return <NotFound />;

  const style = { "--brand": exp.brand.primary, "--brand-2": exp.brand.secondary } as CSSProperties;

  return (
    <Layout>
      <div aria-hidden style={style} className="pointer-events-none fixed inset-0 z-0 dark:hidden [background-image:linear-gradient(to_bottom,hsl(var(--brand)/0.7),hsl(var(--brand)/0.35)_55%,hsl(var(--brand)/0.12))]" />
      <div
        aria-hidden
        style={style}
        className="pointer-events-none fixed inset-0 z-0 dark:bg-background [--a:0.12] dark:[--a:0.28] [background-image:radial-gradient(ellipse_at_top_left,hsl(var(--brand)/var(--a)),transparent_60%),radial-gradient(ellipse_at_bottom_right,hsl(var(--brand)/var(--a)),transparent_60%)]"
      />
      <ParticleNetwork color={exp.brand.primary} />
      <div style={style} className="relative z-10">
        <section className="container-wide pt-10">
          <Link to="/experiencias" className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-foreground/70 hover:text-foreground">
            <ArrowLeft size={16} /> Experiências
          </Link>
        </section>

        <section className="container-wide mt-8">
          <div className="flex flex-col items-center gap-6 rounded-3xl bg-[linear-gradient(135deg,hsl(var(--brand-2)),hsl(var(--brand)))] px-8 py-16 text-center">
            <img src={exp.logo} alt={`Logo ${exp.company}`} className="h-28 md:h-40 object-contain drop-shadow-xl" />
            <h1 className="font-display text-4xl md:text-6xl font-bold text-[hsl(0_0%_100%)]">{exp.company}</h1>
          </div>
        </section>

        <section className="container-wide py-16">
          <div className="mb-14">
            <h2 className="mb-4 text-xs font-bold tracking-widest uppercase text-muted-foreground">Ferramentas</h2>
            <div className="flex flex-wrap gap-2">
              {exp.tools.map((t) => (
                <span key={t} className="rounded-full border border-[hsl(var(--brand)/0.6)] px-3 py-1 text-xs font-bold tracking-wider">{t}</span>
              ))}
            </div>
          </div>

          <ol className="relative space-y-12">
            <span aria-hidden className="absolute bottom-2 left-3 top-2 w-0.5 -translate-x-1/2 bg-[hsl(var(--brand))] md:left-1/2" />
            {exp.roles.map((role, index) => {
              const onRight = index % 2 === 0;
              return (
                <li key={role.title} className="relative pl-10 md:grid md:grid-cols-2 md:pl-0">
                  <span aria-hidden className="absolute left-3 top-1.5 h-4 w-4 -translate-x-1/2 rounded-full bg-[hsl(var(--brand))] ring-4 ring-background md:left-1/2" />
                  <div
                    className={
                      onRight
                        ? "md:col-start-2 md:row-start-1 md:pl-12"
                        : "md:col-start-1 md:row-start-1 md:pr-12 md:text-right"
                    }
                  >
                    <p className="text-xs font-bold tracking-widest uppercase text-muted-foreground">
                      {role.end ? `${role.start} — ${role.end}` : role.start}
                    </p>
                    <h3 className="mt-1 font-display text-2xl md:text-3xl font-bold">{role.title}</h3>
                    <p className="mt-3 leading-relaxed text-foreground/80">{role.description}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      </div>
    </Layout>
  );
};

export default Experience;
