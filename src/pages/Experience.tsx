import { Link, useParams } from "react-router-dom";
import type { CSSProperties } from "react";
import { ArrowLeft } from "lucide-react";
import { Layout } from "@/components/Layout";
import { experiences } from "@/data/experiences";
import NotFound from "./NotFound";

const Experience = () => {
  const { id } = useParams();
  const exp = experiences.find((e) => e.id === id);
  if (!exp) return <NotFound />;

  const style = { "--brand": exp.brand.primary, "--brand-2": exp.brand.secondary } as CSSProperties;

  return (
    <Layout>
      <div style={style}>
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

        <section className="container-wide py-16 grid gap-8 md:grid-cols-[minmax(150px,0.7fr)_minmax(0,2.3fr)]">
          <div>
            <h2 className="mb-4 text-xs font-bold tracking-widest uppercase text-muted-foreground">Ferramentas</h2>
            <div className="flex flex-wrap gap-2">
              {exp.tools.map((t) => (
                <span key={t} className="rounded-full border border-[hsl(var(--brand)/0.6)] px-3 py-1 text-xs font-bold tracking-wider">{t}</span>
              ))}
            </div>
          </div>

          <ol className="relative space-y-12 md:space-y-16">
            <span className="absolute bottom-2 left-[7px] top-2 w-0.5 bg-[hsl(var(--brand))] md:left-1/2 md:-translate-x-1/2" />
            {exp.roles.map((role, index) => (
              <li
                key={role.title}
                className={`relative w-full pl-8 md:w-1/2 ${index % 2 === 0 ? "md:ml-auto md:pl-10 md:text-left" : "md:mr-auto md:pl-0 md:pr-10 md:text-right"}`}
              >
                <span
                  className={`absolute top-1.5 h-4 w-4 rounded-full bg-[hsl(var(--brand))] ring-4 ring-background ${index % 2 === 0 ? "left-0 md:-left-2" : "left-0 md:left-auto md:-right-2"}`}
                />
                <p className="text-xs font-bold tracking-widest uppercase text-muted-foreground">
                  {role.end && role.end !== "Atual" ? `${role.start} — ${role.end}` : role.start}
                </p>
                <h3 className="mt-1 font-display text-2xl md:text-3xl font-bold">{role.title}</h3>
                <p className="mt-3 leading-relaxed text-foreground/80">{role.description}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </Layout>
  );
};

export default Experience;
