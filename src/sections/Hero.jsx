import { useEffect, useRef, useState } from "react";
import "@fontsource/josefin-sans/300.css";
import "@fontsource/josefin-sans/400.css";
import styles from "./Hero.module.css";
import { FaChevronDown } from "react-icons/fa";
import backgroundVideo from "../assets/images/background.mp4";
import heroFrame from "../assets/images/hero-frame.jpg";
import ElevatorPanel from "../components/ElevatorPanel";
import ProjectFloor from "../components/ProjectFloor";
import { FLOORS } from "../data/floors";
import { createFrameSequence } from "../utils/frameSequence";
import { useSiteSound } from "../hooks/useSiteSound";

const TITLE = "Hello, World. I'm Anastasia.";
const SUBTITLE = "Full-stack developer.";

const FRAMES_PER_CLIP = 121;
const CLIPS = [{ clip: "crack" }, ...FLOORS];
const frameUrls = (folder) =>
  CLIPS.flatMap(({ clip, frames = FRAMES_PER_CLIP }) =>
    Array.from(
      { length: frames },
      (_, i) => `${folder}/${clip}/${String(i + 1).padStart(3, "0")}.webp`,
    ),
  );

// Phones only ever show the middle of a landscape frame, so they get smaller
// portrait frames cut from the same clips.
const LANDSCAPE = { urls: frameUrls("/frames"), width: 1280, height: 720 };
const PORTRAIT = { urls: frameUrls("/frames/mobile"), width: 480, height: 720 };
const PORTRAIT_QUERY = "(max-aspect-ratio: 2/3)";

// Phones and tablets get a still background: when they refuse to autoplay (low
// power mode, for example), they draw a play button over the video.
const TOUCH_QUERY = "(pointer: coarse), (max-width: 700px)";

// The whole scene is timed in "screens": 1 = one viewport height of scrolling.
const BREAK_SCREENS = 2;
const MESSAGE_OUT = [2.1, 2.4];
const CANVAS_IN = [2, 2.15];
const OVERLAY_OUT = [2.2, 2.9];
// How much of the dark overlay stays over the film (0–1).
const FILM_SHADE = 0.6;
const SKIP_IN = [0.3, 0.5];
const PANEL_IN = [4.6, 4.9];
const WELCOME_IN = [4.8, 5];
const WELCOME_OUT = [5.9, 6.1];
const SCROLL_HINT_OUT = 0.3;

// Every floor has the same rhythm, counted from the moment it starts: the doors
// open, the slides change while the film runs slowly, and the doors close.
const FIRST_FLOOR = 6;
const DOORS_OPEN = 1.2;
const SLIDE_SCREENS = 1.05;
const SLIDE_FADE = 0.14;
const DOORS_CLOSE = 0.7;
const PAUSE = 0.2;
const HALL_FRAMES = [46, 79];

const TIMELINE = [];
let nextStart = FIRST_FLOOR;
let nextFrame = FRAMES_PER_CLIP;
FLOORS.forEach((floor) => {
  const frames = floor.frames ?? FRAMES_PER_CLIP;
  const open = nextStart + (floor.doorsOpen ?? DOORS_OPEN);
  const slidesStart = open + 0.3;
  const close = slidesStart + floor.slides.length * SLIDE_SCREENS + 0.1;
  const end = close + (floor.doorsClose ?? DOORS_CLOSE);
  TIMELINE.push({
    start: nextStart,
    open,
    slidesStart,
    close,
    end,
    firstFrame: nextFrame,
    lastFrame: nextFrame + frames - 1,
    hallFrames: floor.hallFrames ?? HALL_FRAMES,
  });
  nextStart = end + PAUSE;
  nextFrame += frames;
});
const TOTAL_SCREENS = nextStart;

// [screen, frame] pairs; frames are interpolated in between.
const FILM = [
  [2.2, 0],
  [5.1, FRAMES_PER_CLIP - 1],
  ...TIMELINE.flatMap(({ start, open, close, end, firstFrame, lastFrame, hallFrames }) => [
    [start, firstFrame],
    [open, firstFrame + hallFrames[0]],
    [close, firstFrame + hallFrames[1]],
    [end, lastFrame],
  ]),
];

// Sounds that play when the scroll passes a point: `down` towards the projects,
// `up` on the way back. The doors stay open on the last floor.
const SOUND_CUES = [
  { at: 2.45, down: ["crack"], up: [] },
  ...TIMELINE.flatMap(({ start, close }, index) => [
    { at: start, down: ["ding", "doors"], up: ["doors"] },
    ...(index < TIMELINE.length - 1
      ? [{ at: close, down: ["doors"], up: ["ding", "doors"] }]
      : []),
  ]),
];
const HUM_IN = [4.4, 5.2];
const HUM_OUT = [TOTAL_SCREENS - 0.8, TOTAL_SCREENS - 0.1];
const HUM_IDLE = 0.3;

// Progress of the break itself (0–1) at which each part happens.
const BUTTON_SLIP = [0.04, 0.2];
const BUTTON_FALL = [0.28, 0.5];
const LETTERS_START = 0.22;
const LETTERS_SPREAD = 0.3;
const LETTER_FALL_LENGTH = 0.24;
const MESSAGE_IN = [0.8, 0.9];

const clamp = (value) => Math.min(1, Math.max(0, value));
const phase = (progress, [start, end]) =>
  clamp((progress - start) / (end - start));

const frameAt = (screen) => {
  if (screen <= FILM[0][0]) return FILM[0][1];
  for (let i = 1; i < FILM.length; i++) {
    const [start, from] = FILM[i - 1];
    const [end, to] = FILM[i];
    if (screen <= end) {
      return from + (to - from) * phase(screen, [start, end]);
    }
  }
  return FILM.at(-1)[1];
};

const fade = (element, opacity) => {
  element.style.opacity = opacity;
  element.style.visibility = opacity ? "visible" : "hidden";
};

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
  const { soundRef } = useSiteSound();
  const stageRef = useRef(null);
  const [isTouch] = useState(() => window.matchMedia(TOUCH_QUERY).matches);
  const videoRef = useRef(null);
  const frameRef = useRef(null);
  const buttonRef = useRef(null);
  const messageRef = useRef(null);
  const canvasRef = useRef(null);
  const overlayRef = useRef(null);
  const welcomeRef = useRef(null);
  const floorRefs = useRef([]);
  const panelRef = useRef(null);

  const goToFloor = (index) => {
    const stage = stageRef.current;
    const distance = stage.offsetHeight - window.innerHeight;
    const screen = TIMELINE[index].slidesStart + 0.1;
    window.scrollTo({ top: (screen / TOTAL_SCREENS) * distance });
  };

  // Lands in the middle of the slide, where it is fully visible. The scene
  // eases there, so the slides change just as they do when scrolling.
  const goToSlide = (floorIndex, slideIndex) => {
    const stage = stageRef.current;
    const distance = stage.offsetHeight - window.innerHeight;
    const screen =
      TIMELINE[floorIndex].slidesStart + (slideIndex + 0.5) * SLIDE_SCREENS;
    window.scrollTo({ top: (screen / TOTAL_SCREENS) * distance });
  };

  useEffect(() => {
    const stage = stageRef.current;
    const video = videoRef.current;
    const letters = [...stage.querySelectorAll("[data-letter]")];
    const floors = floorRefs.current.filter(Boolean).map((element, index) => ({
      element,
      slides: [...element.querySelectorAll("[data-slide]")],
      lastSlide: FLOORS[index].slides.length - 1,
    }));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let current = 0;
    let frameId = null;
    const portrait = window.matchMedia(PORTRAIT_QUERY);
    const panelFloors = panelRef.current.querySelector("[data-floors]");
    const panelButtons = [...panelFloors.children];
    const scrollHint = panelRef.current.querySelector("[data-scroll-hint]");
    const lastFloor = TIMELINE.at(-1);
    let hasVideoStarted = false;

    const createFilm = () => {
      const { urls, width, height } = portrait.matches ? PORTRAIT : LANDSCAPE;
      const canvas = canvasRef.current;
      canvas.width = width;
      canvas.height = height;
      return createFrameSequence(canvas, urls, () => requestTick());
    };
    let film = createFilm();

    const switchFilm = () => {
      film.destroy();
      film = createFilm();
      requestTick();
    };

    const getTarget = () => {
      if (reducedMotion.matches) return 0;
      const distance = stage.offsetHeight - window.innerHeight;
      return distance > 0
        ? clamp(window.scrollY / distance) * TOTAL_SCREENS
        : 0;
    };

    const render = (screen, isJumping) => {
      const progress = clamp(screen / BREAK_SCREENS);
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
      // Without a playing video the still frame simply stays.
      frameRef.current.style.opacity =
        hasVideoStarted && !video.paused ? phase(progress, [0, 0.2]) : 1;

      fade(
        messageRef.current,
        phase(progress, MESSAGE_IN) * (1 - phase(screen, MESSAGE_OUT)),
      );

      if (screen > 0) film.preloadKeyframes();
      if (screen > 1) film.draw(frameAt(screen), !isJumping);
      fade(canvasRef.current, phase(screen, CANVAS_IN));
      overlayRef.current.style.opacity =
        1 - (1 - FILM_SHADE) * phase(screen, OVERLAY_OUT);
      fade(
        welcomeRef.current,
        phase(screen, WELCOME_IN) * (1 - phase(screen, WELCOME_OUT)),
      );

      fade(panelRef.current, phase(screen, SKIP_IN));
      fade(
        panelFloors,
        screen > SKIP_IN[0] ? phase(screen, PANEL_IN) : 0,
      );
      // Takes over from the welcome text and stays until the last card leaves.
      fade(
        scrollHint,
        phase(screen, WELCOME_OUT) *
          (1 -
            phase(screen, [lastFloor.close - SCROLL_HINT_OUT, lastFloor.close])),
      );
      panelButtons.forEach((button, index) => {
        const { start, end } = TIMELINE[index];
        if (screen >= start && screen <= end + PAUSE) {
          button.setAttribute("aria-current", "true");
        } else {
          button.removeAttribute("aria-current");
        }
      });

      floors.forEach(({ element, slides, lastSlide }, floorIndex) => {
        const { open, slidesStart, close } = TIMELINE[floorIndex];
        const opacity =
          phase(screen, [open, open + 0.3]) *
          (1 - phase(screen, [close - 0.1, close + 0.1]));
        fade(element, opacity);

        // Each slide fades out completely before the next one fades in.
        const position = (screen - slidesStart) / SLIDE_SCREENS;
        slides.forEach((slide) => {
          const index = Number(slide.dataset.slide);
          const fadeIn =
            index === 0 ? 1 : phase(position, [index, index + SLIDE_FADE]);
          const fadeOut =
            index === lastSlide
              ? 0
              : phase(position, [index + 1 - SLIDE_FADE, index + 1]);
          fade(slide, opacity ? fadeIn * (1 - fadeOut) : 0);
        });
      });

      if (!video) return;
      if (progress > 0.2) video.pause();
      else if (video.paused && !reducedMotion.matches) video.play().catch(() => {});
    };

    const playSounds = (previous, screen, isJumping) => {
      const sound = soundRef.current;
      if (!sound) return;

      const speed = clamp(Math.abs(screen - previous) * 25);
      const inElevator = phase(screen, HUM_IN) * (1 - phase(screen, HUM_OUT));
      sound.setHum(inElevator * (HUM_IDLE + (1 - HUM_IDLE) * speed));

      if (isJumping) return;
      SOUND_CUES.forEach(({ at, down, up }) => {
        const names =
          previous < at && screen >= at
            ? down
            : previous >= at && screen < at
              ? up
              : [];
        names.forEach((name, index) => sound.play(name, index * 0.5));
      });
    };

    const tick = () => {
      const target = getTarget();
      const previous = current;
      current += (target - current) * 0.14;
      if (Math.abs(target - current) < 0.0005) current = target;
      const isJumping = Math.abs(target - current) > 1;
      render(current, isJumping);
      playSounds(previous, current, isJumping);
      frameId = current === target ? null : requestAnimationFrame(tick);
    };

    const requestTick = () => {
      if (frameId === null) frameId = requestAnimationFrame(tick);
    };

    const handlePlaying = () => {
      hasVideoStarted = true;
      requestTick();
    };

    requestTick();
    video?.addEventListener("playing", handlePlaying);
    window.addEventListener("scroll", requestTick, { passive: true });
    window.addEventListener("resize", requestTick);
    reducedMotion.addEventListener("change", requestTick);
    portrait.addEventListener("change", switchFilm);

    return () => {
      cancelAnimationFrame(frameId);
      film.destroy();
      video?.removeEventListener("playing", handlePlaying);
      window.removeEventListener("scroll", requestTick);
      window.removeEventListener("resize", requestTick);
      reducedMotion.removeEventListener("change", requestTick);
      portrait.removeEventListener("change", switchFilm);
    };
  }, [soundRef]);

  return (
    <section
      className={styles.stage}
      id="hero"
      ref={stageRef}
      style={{ "--screens": TOTAL_SCREENS + 1 }}
    >
      <div className={styles.hero}>
        {!isTouch && (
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
        )}
        <img ref={frameRef} className={styles.frame} src={heroFrame} alt="" />

        <canvas
          ref={canvasRef}
          className={styles.film}
          width="1280"
          height="720"
          aria-hidden="true"
        />

        <div ref={overlayRef} className={styles.overlay}></div>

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

        <p ref={welcomeRef} className={`${styles.message} ${styles.welcome}`}>
          <span>
            Welcome to the <strong>real portfolio</strong>
            <span className={styles.welcomeHint}>
              Scroll to see the projects
              <FaChevronDown aria-hidden="true" />
            </span>
          </span>
        </p>

        {FLOORS.map((floor, index) => (
          <ProjectFloor
            key={floor.clip}
            project={floor}
            onSelectSlide={(slideIndex) => goToSlide(index, slideIndex)}
            ref={(element) => {
              floorRefs.current[index] = element;
            }}
          />
        ))}

        <ElevatorPanel ref={panelRef} floors={FLOORS} onSelect={goToFloor} />
      </div>
    </section>
  );
}
