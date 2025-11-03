"use client";
import { useState } from "react";
import EyeCamera from "./components/EyeCamera";
import EyeTracker from "./components/EyeTracker";
import PointerOverlay from "./components/PointerOverlay";
import BlinkEffect from "./components/BlinkEffect";
import CommandPanel from "./components/CommandPanel";

export default function Home() {
  const [command, setCommand] = useState("Waiting...");
  const [gaze, setGaze] = useState(null);
  const [blink, setBlink] = useState(false);
  const [ear, setEar] = useState(0);

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 flex flex-col items-center py-12">
      <h1 className="text-white text-4xl font-bold mb-6">👁️ Eye Control — Live</h1>
      <EyeCamera />
      <PointerOverlay gaze={gaze} />
      <BlinkEffect blink={blink} />
      <EyeTracker
        setCommand={(c) => { setCommand(c); }}
        setGaze={(g) => { setGaze(g); }}
        setBlink={(b) => { setBlink(b); }}
      />
      <CommandPanel command={command} ear={ear} />
    </main>
  );
}
