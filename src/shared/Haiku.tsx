import { hereHaiku } from "@/content/projects";
import s from "./Haiku.module.css";

type World = keyof typeof hereHaiku;

/**
 * The haiku left where a portfolio would link to itself. Each world has one
 * for the day theme and one for the night; both are in the HTML and CSS
 * shows the one that matches the page, so it never flickers on load.
 * Inside a revealed element ([data-in="true"]), the lines arrive one by one.
 */
export default function Haiku({
  world,
  className = "",
  lineClassName = "",
  lastLineClassName = "",
}: {
  world: World;
  className?: string;
  lineClassName?: string;
  lastLineClassName?: string;
}) {
  const poem = hereHaiku[world];
  return (
    <div className={className}>
      {(["day", "night"] as const).map((time) => (
        <blockquote key={time} className={`${s.poem} ${time === "day" ? s.day : s.night}`}>
          {poem[time].map((line, i) => (
            <span
              key={line}
              className={`${s.line} ${lineClassName} ${i === 2 ? lastLineClassName : ""}`}
              style={{ ["--i" as string]: i }}
            >
              {line}
            </span>
          ))}
        </blockquote>
      ))}
    </div>
  );
}
