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

        <section className="container-wide py-16 grid gap-12 md:grid-cols-[1fr_2fr]">
          <div>
            <h2 className="mb-4 text-xs font-bold tracking-widest uppercase text-muted-foreground">Ferramentas</h2>
            <div className="flex flex-wrap gap-2">
              {exp.tools.map((t) => (
                <span key={t} className="rounded-full border border-[hsl(var(--brand)/0.6)] px-3 py-1 text-xs font-bold tracking-wider">{t}</span>
              ))}
            </div>
          </div>

          <ol className="relative border-l-2 border-[hsl(var(--brand))] pl-8 space-y-12">
            {exp.roles.map((role) => (
              <li key={role.title} className="relative">
                <span className="absolute -left-[2.55rem] top-1.5 h-4 w-4 rounded-full bg-[hsl(var(--brand))] ring-4 ring-background" />
                <p className="text-xs font-bold tracking-widest uppercase text-muted-foreground">{role.end ? `${role.start} — ${role.end}` : role.start}</p>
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
