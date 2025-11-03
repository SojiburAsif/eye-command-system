"use client";
import { FaBolt } from "react-icons/fa";
export default function CommandPanel({ command, ear }) {
  return (
    <div className="bg-gray-900 text-white p-4 rounded-xl shadow-lg mt-6 w-80">
      <div className="flex items-center gap-2">
        <FaBolt /> <h3 className="font-semibold">Live Command</h3>
      </div>
      <div className="mt-3 font-mono text-lg text-green-300">{command}</div>
      <div className="mt-2 text-sm text-gray-400">EAR: {ear?.toFixed(3)}</div>
      <div className="mt-3 flex gap-2 text-xs text-yellow-300">
        <span>Look Left → Left arrow</span>
        <span>•</span>
        <span>Look Right → Right arrow</span>
        <span>•</span>
        <span>Blink → Space</span>
      </div>
    </div>
  );
}
