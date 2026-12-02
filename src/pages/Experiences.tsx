import { BackgroundSymbols } from "@/components/BackgroundSymbols";
import { BriefcaseBusiness, Building2 } from "lucide-react";
import { Layout } from "@/components/Layout";
import { ExperienceCard } from "@/components/ExperienceCard";
import { experiences } from "@/data/experiences";

const Experiences = () => (
  <Layout>
      <BackgroundSymbols left={Building2} right={BriefcaseBusiness} />
    <div className="relative overflow-hidden">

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
