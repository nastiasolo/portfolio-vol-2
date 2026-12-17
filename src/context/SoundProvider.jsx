import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { SoundContext } from "./SoundContext";
import { createElevatorSound } from "../utils/elevatorSound";
import crackUrl from "../assets/sounds/crack.mp3";

const STORAGE_KEY = "portfolio-sound";
const UNLOCK_EVENTS = ["pointerup", "touchend", "keydown"];

// Browsers keep a page silent until the visitor clicks, taps or presses a key
// (scrolling doesn't count). So sound is wanted by default, but `isSoundOn`
// only becomes true once it can really be heard.
export function SoundProvider({ children }) {
  const [isWanted, setIsWanted] = useState(
    () => localStorage.getItem(STORAGE_KEY) !== "off",
  );
  const [isRunning, setIsRunning] = useState(false);
  const contextRef = useRef(null);
  const soundRef = useRef(null);
  const isSoundOn = isWanted && isRunning;

  const unlock = useCallback(() => {
    if (!contextRef.current) {
      const AudioContext = window.AudioContext ?? window.webkitAudioContext;
      if (!AudioContext) return;
      const context = new AudioContext();
      context.onstatechange = () => setIsRunning(context.state === "running");
      contextRef.current = context;
      soundRef.current = createElevatorSound(context, crackUrl);
    }
    contextRef.current.resume().catch(() => {});
  }, []);

  useEffect(() => {
    if (!isWanted || isRunning) return;
    const handleGesture = (event) => {
      // The sound button decides for itself.
      if (event.target.closest?.("[data-sound-toggle]")) return;
      unlock();
    };
    UNLOCK_EVENTS.forEach((name) => window.addEventListener(name, handleGesture));
    return () =>
      UNLOCK_EVENTS.forEach((name) =>
        window.removeEventListener(name, handleGesture),
      );
  }, [isWanted, isRunning, unlock]);

  useEffect(() => {
    soundRef.current?.setMuted(!isSoundOn);
  }, [isSoundOn]);

  // No humming from a background tab.
  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden) contextRef.current?.suspend();
      else contextRef.current?.resume().catch(() => {});
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  const value = useMemo(
    () => ({
      isSoundOn,
      soundRef,
      toggleSound: () => {
        localStorage.setItem(STORAGE_KEY, isSoundOn ? "off" : "on");
        setIsWanted(!isSoundOn);
        if (!isSoundOn) unlock();
      },
    }),
    [isSoundOn, unlock],
  );

  return (
    <SoundContext.Provider value={value}>{children}</SoundContext.Provider>
  );
}
