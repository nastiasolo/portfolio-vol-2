import styles from "./Skills.module.css";
import useSound from "use-sound";
import hoverSoundFile from "../assets/sounds/hover.wav";
import { useSiteSound } from "../hooks/useSiteSound";

import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaGitAlt,
  FaHtml5,
  FaCss3Alt,
  FaSass,
} from "react-icons/fa";
import { DiJavascript1, DiPostgresql } from "react-icons/di";
import { SiExpress, SiNextdotjs, SiSupabase, SiTypescript } from "react-icons/si";
import { AiOutlineThunderbolt } from "react-icons/ai";
import { TbApi } from "react-icons/tb";
import { IoGameControllerOutline, IoBookOutline } from "react-icons/io5";
import { FaDiceD20 } from "react-icons/fa";

import { GrYoga } from "react-icons/gr";
import { ImCompass } from "react-icons/im";
import { BsPuzzle, BsStars } from "react-icons/bs";

const TECH_STACK = [
  { name: "HTML5", icon: <FaHtml5 className={styles.iconHtml} /> },
  { name: "CSS3", icon: <FaCss3Alt className={styles.iconCss} /> },
  { name: "Sass / SCSS", icon: <FaSass className={styles.iconSass} /> },
  { name: "JavaScript", icon: <DiJavascript1 className={styles.iconJs} /> },
  { name: "TypeScript", icon: <SiTypescript className={styles.iconTs} /> },
  { name: "React", icon: <FaReact className={styles.iconReact} /> },
  { name: "Next.js", icon: <SiNextdotjs className={styles.iconNext} /> },
  { name: "Node.js", icon: <FaNodeJs className={styles.iconNode} /> },
  { name: "Express", icon: <SiExpress className={styles.iconExpress} /> },
  {
    name: "Python / FastAPI",
    icon: <FaPython className={styles.iconPython} />,
  },
  {
    name: "PostgreSQL",
    icon: <DiPostgresql className={styles.iconPostgres} />,
  },
  { name: "Supabase", icon: <SiSupabase className={styles.iconSupabase} /> },
  { name: "REST API", icon: <TbApi className={styles.iconApi} /> },
  { name: "Vite", icon: <AiOutlineThunderbolt className={styles.iconVite} /> },
  { name: "Git", icon: <FaGitAlt className={styles.iconGit} /> },
  { name: "AI Tools", icon: <BsStars className={styles.iconAi} /> },
];

const LANGUAGES = [
  { name: "English", level: "Fluent" },
  { name: "Russian", level: "Native" },
  { name: "Danish", level: "Intermediate (ongoing)" },
];

const HOBBIES = [
  { name: "Yoga", icon: <GrYoga className={styles.iconYoga} /> },
  { name: "Puzzles", icon: <BsPuzzle className={styles.iconPuzzle} /> },
  {
    name: "Video Games",
    icon: <IoGameControllerOutline className={styles.iconGames} />,
  },
  { name: "Travelling", icon: <ImCompass className={styles.iconTravel} /> },
  {
    name: "Literature",
    icon: <IoBookOutline className={styles.iconLiterature} />,
  },
  {
    name: "Board Games",
    icon: <FaDiceD20 className={styles.iconBoardGames} />,
  },
];

export default function Skills() {
  const { isSoundOn } = useSiteSound();
  const [playHover] = useSound(hoverSoundFile, {
    volume: 0.1,
    interrupt: true,
    soundEnabled: isSoundOn,
  });

  return (
    <section className={styles.skills} id="skills">
      <div className={styles.container}>
        <h2 className="section-title">
          What I work with, <em>and what I unwind with</em>
        </h2>

        <div className={styles.grid}>
          <div className={`${styles.panel} ${styles.toolkit}`}>
            <h3 className={styles.panelTitle}>Tech stack</h3>
            <ul className={styles.tools}>
              {TECH_STACK.map((skill) => (
                <li
                  key={skill.name}
                  className={styles.skillItem}
                  onMouseEnter={playHover}
                >
                  <span className={styles.iconWrapper}>{skill.icon}</span>
                  {skill.name}
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.panel}>
            <h3 className={styles.panelTitle}>Languages</h3>
            <ul className={styles.languages}>
              {LANGUAGES.map((language) => (
                <li key={language.name} onMouseEnter={playHover}>
                  <span>{language.name}</span>
                  <span className={styles.level}>{language.level}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.panel}>
            <h3 className={styles.panelTitle}>Beyond coding</h3>
            <ul className={styles.hobbies}>
              {HOBBIES.map((hobby) => (
                <li
                  key={hobby.name}
                  className={styles.hobbyItem}
                  onMouseEnter={playHover}
                >
                  <span className={styles.hobbyIcon}>{hobby.icon}</span>
                  {hobby.name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
