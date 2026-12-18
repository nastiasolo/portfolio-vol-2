import { FaChevronDown } from "react-icons/fa";
import styles from "./ElevatorPanel.module.css";

// Elevator buttons: jump to any floor, or skip the ride. The parent fades the
// panel in and marks the current floor with aria-current.
export default function ElevatorPanel({ floors, onSelect, ref }) {
  return (
    <nav ref={ref} className={styles.panel} aria-label="Project floors">
      <p className={styles.scrollHint} data-scroll-hint>
        This elevator runs on scrolling
        <FaChevronDown aria-hidden="true" />
      </p>
      <div className={styles.floors} data-floors>
        {floors.map(({ floor, title, button }, index) => (
          <button
            key={title}
            type="button"
            className={styles.button}
            aria-label={`${floor}: ${title}`}
            data-title={title}
            onClick={() => onSelect(index)}
          >
            {button}
          </button>
        ))}
      </div>
      <a href="#projects" className={styles.skip}>
        Skip
      </a>
    </nav>
  );
}
