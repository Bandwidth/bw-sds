// Placeholder content shared by the AI chat stories: the sample conversation
// of the Figma components, the chat box buttons and the list of chats.
import { AISidebarItem } from "compositions";
import { IconCode, IconImage, IconMic } from "icons";
import { IconButton } from "primitives";
import type { ReactNode } from "react";

export const userMessage =
  "Hey Flippy! Write me a script for building an Analag Clock.";

export const response =
  "Sure. Here is a Typescript code block for your Analog Clock project. It is built using React, and uses the local time for London, England as standard. Let me know if you would like to make any refinements to the code.";

export const code = `import React, { useState, useEffect } from "react";
import { defineProperties } from "figma:react";

export default function AnalogClock({
  updateInterval = 1000,
  secondHandColor = "red",
  minuteHandColor = "black",
  hourHandColor = "black",
}) {
  const [time, setTime] = useState({ hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const updateClock = () => {
      // Get London's local time using en-GB format
      const londonTimeString = new Date().toLocaleTimeString("en-GB", {
        timeZone: "Europe/London",
        hour12: false
      });
      const [hoursStr, minutesStr, secondsStr] = londonTimeString.split(":");
      setTime({
        hours: parseInt(hoursStr, 10),
        minutes: parseInt(minutesStr, 10),
        seconds: parseInt(secondsStr, 10)
      });
    };

    updateClock();
    const timerId = setInterval(updateClock, updateInterval);
    return () => clearInterval(timerId);
  }, [updateInterval]);
`;

// A few lines of colouring for the sample above, so the story shows the
// Figma colours. A product would run highlight.js (as Alloy's CodeBlock does)
// and pass its output; AIChatCodeBlock styles the same class names.
const TOKENS: [className: string, pattern: string][] = [
  ["hljs-comment", "\\/\\/.*$"],
  ["hljs-string", '"(?:[^"\\\\]|\\\\.)*"'],
  [
    "hljs-keyword",
    "\\b(?:import|from|export|default|function|const|return|new)\\b",
  ],
  ["hljs-operator", "=>|="],
  ["hljs-number", "\\b(?:\\d+|true|false)\\b"],
  ["hljs-built_in", "\\bDate\\b"],
  ["hljs-property", "(?<=\\.)[A-Za-z_]\\w*"],
  ["hljs-title", "\\b[A-Za-z_]\\w*(?=\\()"],
  ["hljs-attr", "\\b[A-Za-z_]\\w*(?=:)"],
];
const TOKEN_PATTERN = new RegExp(
  TOKENS.map(([, pattern]) => `(${pattern})`).join("|"),
  "gm",
);

export function highlight(source: string): ReactNode[] {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of source.matchAll(TOKEN_PATTERN)) {
    const start = match.index ?? 0;
    if (start > last) parts.push(source.slice(last, start));
    const group = match.slice(1).findIndex((value) => value !== undefined);
    parts.push(
      <span className={TOKENS[group][0]} key={start}>
        {match[0]}
      </span>,
    );
    last = start + match[0].length;
  }
  if (last < source.length) parts.push(source.slice(last));
  return parts;
}

export const chatBoxActions = (
  <>
    <IconButton aria-label="Add an image" size="small" variant="subtle">
      <IconImage size="20" />
    </IconButton>
    <IconButton aria-label="Add code" size="small" variant="subtle">
      <IconCode size="20" />
    </IconButton>
    <IconButton aria-label="Dictate" size="small" variant="subtle">
      <IconMic size="20" />
    </IconButton>
  </>
);

export const chats = (
  <>
    <AISidebarItem isSelected>Analog Clock React app</AISidebarItem>
    <AISidebarItem>Simple Design System</AISidebarItem>
    <AISidebarItem>Figma variable planning</AISidebarItem>
    <AISidebarItem>OKCLH token algorithm</AISidebarItem>
    <AISidebarItem>Component naming advice</AISidebarItem>
  </>
);
