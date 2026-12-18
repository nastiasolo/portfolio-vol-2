import ProjectCard from "../components/ProjectCard";
import { PROJECTS } from "../data/projects";
import styles from "./Projects.module.css";

export default function Projects() {
  return (
    <section className={styles.projects} id="projects">
      <div className={styles.container}>
        <h2 className="section-title">
          All projects, <em>no elevator</em>
        </h2>

        <div className={styles.grid}>
          {PROJECTS.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
