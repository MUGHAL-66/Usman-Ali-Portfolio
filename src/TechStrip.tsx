import { useState } from "react";
import {
  siReact,
  siNextdotjs,
  siTypescript,
  siNodedotjs,
  siShopify,
  siPython,
  siDotnet,
  siDocker,
  siMongodb,
  siTailwindcss,
} from "simple-icons";
import { Pause, Play } from "lucide-react";

const tools = [
  siReact,
  siNextdotjs,
  siTypescript,
  siNodedotjs,
  siShopify,
  siPython,
  siDotnet,
  siDocker,
  siMongodb,
  siTailwindcss,
];

export default function TechStrip() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="tech-strip" role="group" aria-label="Technologies" tabIndex={0}>
      <div className="tech-track" style={{ animationPlayState: paused ? "paused" : undefined }}>
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1}>
            {tools.map((tool) => (
              <li key={tool.slug}>
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d={tool.path} />
                </svg>
                {tool === siDotnet ? <span className="sr-only">.NET</span> : tool.title}
                <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3.4" aria-hidden="true">
                  <path d="M12 0v24M0 12h24M3.5 3.5l17 17m0-17-17 17" />
                </svg>
              </li>
            ))}
          </ul>
        ))}
      </div>
      <button
        onClick={() => setPaused(!paused)}
        aria-label={paused ? "Play technology strip" : "Pause technology strip"}
      >
        {paused ? <Play size={15} /> : <Pause size={15} />}
      </button>
    </div>
  );
}
