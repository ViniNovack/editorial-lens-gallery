import { BackgroundSymbols } from "@/components/BackgroundSymbols";
import { BriefcaseBusiness } from "lucide-react";
import { Layout } from "@/components/Layout";
import { ProjectListItem } from "@/components/ProjectListItem";
import { projects } from "@/data/projects";

const Work = () => {
  return (
    <Layout>
      <BackgroundSymbols left={BriefcaseBusiness} right={BriefcaseBusiness} />
      <div className="relative overflow-hidden">

        {/* Header */}
        <section className="container-wide relative z-10 pt-16 md:pt-24 pb-16 md:pb-20">
          <h1 className="font-display text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight">
            Projetos
          </h1>
        </section>

        {/* Project List */}
        <section className="relative z-10 pb-24">
          {projects.map((project, index) => (
            <ProjectListItem
              key={project.id}
              id={project.id}
              title={project.title}
              tags={project.tags}
              year={project.year}
              image={project.hoverImage || project.coverImage}
              index={index}
            />
          ))}
        </section>
      </div>
    </Layout>
  );
};

export default Work;
