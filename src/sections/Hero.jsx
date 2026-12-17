import { useEffect, useRef } from "react";
import styles from "./Hero.module.css";
import backgroundVideo from "../assets/images/background.mp4";
import heroFrame from "../assets/images/hero-frame.jpg";

const TITLE = "Hello, World. I'm Anastasia.";
const SUBTITLE = "Frontend-developer.";

// Scroll progress (0–1) at which each part of the break happens.
const BUTTON_SLIP = [0.04, 0.2];
const BUTTON_FALL = [0.28, 0.5];
const LETTERS_START = 0.22;
const LETTERS_SPREAD = 0.3;
const LETTER_FALL_LENGTH = 0.24;
const MESSAGE_IN = [0.8, 0.9];

const clamp = (value) => Math.min(1, Math.max(0, value));
const phase = (progress, [start, end]) =>
  clamp((progress - start) / (end - start));

// Same "random" number for the same letter, so scrolling back repairs the page.
const random = (seed) => {
  const x = Math.sin(seed * 127.1) * 43758.5453;
  return x - Math.floor(x);
};

// Splits text into letters, grouped by word so lines only wrap between words.
function FallingText({ text }) {
  return (
    <>
      <span className={styles.srOnly}>{text}</span>
      <span aria-hidden="true">
        {text.split(" ").map((word, wordIndex) => (
          <span key={wordIndex}>
            {wordIndex > 0 && " "}
            <span className={styles.word}>
              {[...word].map((letter, index) => (
                <span key={index} className={styles.letter} data-letter>
                  {letter}
                </span>
              ))}
            </span>
          </span>
        ))}
      </span>
    </>
  );
}

export default function Hero() {
  const stageRef = useRef(null);
  const videoRef = useRef(null);
  const frameRef = useRef(null);
  const buttonRef = useRef(null);
  const messageRef = useRef(null);

  useEffect(() => {
    const stage = stageRef.current;
    const video = videoRef.current;
    const letters = [...stage.querySelectorAll("[data-letter]")];
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let current = 0;
    let frameId = null;

    const getTarget = () => {
      if (reducedMotion.matches) return 0;
      const distance = stage.offsetHeight - window.innerHeight;
      return distance > 0 ? clamp(window.scrollY / distance) : 0;
    };

    const render = (progress) => {
      const fallDistance = window.innerHeight * 1.2;

      letters.forEach((letter, index) => {
        const start = LETTERS_START + random(index + 1) * LETTERS_SPREAD;
        const t = phase(progress, [start, start + LETTER_FALL_LENGTH]);
        const drift = (random(index + 50) - 0.5) * 160 * t;
        const spin = (random(index + 100) - 0.5) * 540 * t;
        letter.style.transform = t
          ? `translate(${drift}px, ${t * t * fallDistance}px) rotate(${spin}deg)`
          : "";
      });

      // The button loses one corner first, hangs there, then drops.
      const slip = phase(progress, BUTTON_SLIP);
      const fall = phase(progress, BUTTON_FALL);
      const button = buttonRef.current;
      button.style.transform = slip
        ? `translateY(${fall * fall * fallDistance}px) rotate(${slip * 16 + fall * 50}deg)`
        : "";
      button.style.visibility = fall === 1 ? "hidden" : "";

      // The moving background settles on the first frame of the crack clip.
      frameRef.current.style.opacity = phase(progress, [0, 0.2]);

      const message = phase(progress, MESSAGE_IN);
      messageRef.current.style.opacity = message;
      messageRef.current.style.visibility = message ? "visible" : "hidden";

      if (progress > 0.2) video.pause();
      else if (video.paused && !reducedMotion.matches) video.play().catch(() => {});
    };

    const tick = () => {
      const target = getTarget();
      current += (target - current) * 0.14;
      if (Math.abs(target - current) < 0.0005) current = target;
      render(current);
      frameId = current === target ? null : requestAnimationFrame(tick);
    };

    const requestTick = () => {
      if (frameId === null) frameId = requestAnimationFrame(tick);
    };

    requestTick();
    window.addEventListener("scroll", requestTick, { passive: true });
    window.addEventListener("resize", requestTick);
    reducedMotion.addEventListener("change", requestTick);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", requestTick);
      window.removeEventListener("resize", requestTick);
      reducedMotion.removeEventListener("change", requestTick);
    };
  }, []);

  return (
    <section className={styles.stage} id="hero" ref={stageRef}>
      <div className={styles.hero}>
        <video
          ref={videoRef}
          className={styles.videoBg}
          poster={heroFrame}
          loop
          muted
          autoPlay
          playsInline
        >
          <source src={backgroundVideo} type="video/mp4" />
        </video>
        <img ref={frameRef} className={styles.frame} src={heroFrame} alt="" />

        <div className={styles.overlay}></div>

        <div className={styles.content}>
          <h1 className={styles.title}>
            <FallingText text={TITLE} />
          </h1>
          <p className={styles.subtitle}>
            <FallingText text={SUBTITLE} />
          </p>
          <span ref={buttonRef} className={styles.buttonWrapper}>
            <a href="#projects" className={styles.button}>
              Check projects
            </a>
          </span>
        </div>

        <p ref={messageRef} className={styles.message}>
          Oh. That wasn&apos;t supposed to happen.
        </p>
      </div>
    </section>
  );
}
