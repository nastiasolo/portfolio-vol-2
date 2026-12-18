import { FiArrowUpRight } from "react-icons/fi";
import styles from "./ProjectCard.module.css";

export default function ProjectCard({ project }) {
  const { title, description, stack, image, liveLink, githubLink } = project;

  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <img
          src={image}
          alt={`${title} interface`}
          className={styles.image}
          loading="lazy"
        />
      </div>

      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>

        <ul className={styles.stack} aria-label="Technologies">
          {stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        <div className={styles.links}>
          {liveLink && (
            <a
              href={liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primary}
              aria-label={`${title}: live demo`}
            >
              Live demo <FiArrowUpRight aria-hidden="true" />
            </a>
          )}
          <a
            href={githubLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${title}: GitHub`}
          >
            GitHub <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
