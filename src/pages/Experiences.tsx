import { BriefcaseBusiness, Building2 } from "lucide-react";
import { Layout } from "@/components/Layout";
import { ExperienceCard } from "@/components/ExperienceCard";
import { experiences } from "@/data/experiences";

const Experiences = () => (
  <Layout>
    <div className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute -left-[10vw] top-[14vh] z-0 rotate-[-10deg] text-foreground opacity-[0.06]">
        <Building2 strokeWidth={1} className="h-[45vw] w-[45vw] max-h-[720px] max-w-[720px]" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute -right-[8vw] top-[2vh] z-0 rotate-[14deg] text-foreground opacity-[0.045]">
        <BriefcaseBusiness strokeWidth={1} className="h-[32vw] w-[32vw] max-h-[520px] max-w-[520px]" />
      </div>

      <section className="container-wide relative z-10 pt-16 md:pt-24 pb-16 md:pb-20">
        <h1 className="font-display text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight">Experiências</h1>
      </section>

      <section className="container-wide relative z-10 pb-24 flex flex-col gap-10">
        {experiences.map((exp) => (
          <ExperienceCard key={exp.id} experience={exp} />
        ))}
      </section>
    </div>
  </Layout>
);

export default Experiences;
