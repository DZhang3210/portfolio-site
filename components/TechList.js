import React from "react";
import { TECH } from "@/lib/tech";

// Brand colours too dark to see on the dark background (e.g. Next.js black) get lightened there.
const darkModeColor = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const brightness = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return brightness < 110 ? `color-mix(in srgb, ${hex} 45%, white)` : hex;
};

export const TechItem = ({ name }) => {
  const [Icon, color] = TECH[name] ?? [];
  return (
    <li className="flex items-center gap-1.5">
      {Icon && (
        <Icon
          className="w-4 h-4 shrink-0 text-[color:var(--icon)] dark:text-[color:var(--icon-dark)]"
          style={color && { "--icon": color, "--icon-dark": darkModeColor(color) }}
          aria-hidden
        />
      )}
      {name}
    </li>
  );
};

const TechList = ({ tags }) => {
  return (
    <div className="flex flex-col gap-2">
      <div className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-slate-400">
        Technologies
      </div>
      <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-gray-600 dark:text-slate-300">
        {tags.map((tag) => (
          <TechItem key={tag} name={tag} />
        ))}
      </ul>
    </div>
  );
};

export default TechList;
