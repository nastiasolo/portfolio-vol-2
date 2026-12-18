import { FaGithub, FaLinkedin, FaReact } from "react-icons/fa";
import { FiDownload, FiMail, FiTool } from "react-icons/fi";
import resumeFile from "../assets/resume.pdf";
import styles from "./Contacts.module.css";

export default function Contact() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer} id="contact">
      <div className={styles.panel}>
        <div className={styles.text}>
          <h2 className={`section-title ${styles.title}`}>
            Let&apos;s build something together
          </h2>
          <p className={styles.subtitle}>
            I&apos;m always open to new opportunities, collaborations, or just a
            friendly chat about web development.
          </p>

          <div className={styles.actions}>
            <a href="mailto:ag.solodova@gmail.com" className={styles.primary}>
              <FiMail aria-hidden="true" /> Email me
            </a>
            <a
              href={resumeFile}
              download="Anastasia_CV.pdf"
              className={styles.secondary}
            >
              <FiDownload aria-hidden="true" /> Download CV
            </a>
          </div>

          <div className={styles.social}>
            <a
              href="https://github.com/nastiasolo"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub aria-hidden="true" /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/a-solodova/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin aria-hidden="true" /> LinkedIn
            </a>
          </div>
        </div>

        <div className={styles.repair}>
          <img
            src="/frames/mobile/split-it/001.webp"
            alt=""
            className={styles.elevator}
            width="480"
            height="720"
            loading="lazy"
          />
          <p>By the way, something broke on the way down here.</p>
          <button
            type="button"
            className={styles.secondary}
            onClick={() => window.scrollTo({ top: 0 })}
          >
            <FiTool aria-hidden="true" /> Repair website
          </button>
        </div>
      </div>

      <div className={styles.copyright}>
        <p>
          © {currentYear} Built with
          <FaReact className={styles.reactIcon} aria-hidden="true" />
          React
        </p>
        <p>Scenes made with Kling AI</p>
      </div>
    </footer>
  );
}
