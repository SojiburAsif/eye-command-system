"use client";
import { useEffect } from "react";

export default function EyeTracker({ setCommand, setGaze, setBlink }) {
  useEffect(() => {
    let mounted = true;
    const poll = async () => {
      try {
        const res = await fetch("http://127.0.0.1:5000/get-command");
        const data = await res.json();
        if (!mounted) return;
        if (data) {
          if (data.command) setCommand(data.command);
          if (data.gaze) setGaze(data.gaze);
          setBlink(!!data.blink);
        }
      } catch (err) {
        // console.error("poll err", err)
      } finally {
        // schedule next poll
        setTimeout(poll, 150); // ~150ms
      }
    };
    poll();
    return () => {
      mounted = false;
    };
  }, [setCommand, setGaze, setBlink]);

  return null; // no visual UI (icons handled elsewhere)
}
