import { FiVolume2, FiVolumeX } from "react-icons/fi";
import styles from "./SoundToggle.module.css";
import { useSiteSound } from "../hooks/useSiteSound";

export default function SoundToggle() {
  const { isSoundOn, toggleSound } = useSiteSound();
  const label = isSoundOn ? "Turn sound off" : "Turn sound on";

  return (
    <button
      type="button"
      onClick={toggleSound}
      className={styles.toggle}
      aria-label={label}
      title={label}
      data-sound-toggle
    >
      {isSoundOn ? <FiVolume2 /> : <FiVolumeX />}
    </button>
  );
}
