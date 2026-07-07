// src/utils/iconMap.ts
import lamp        from "../assets/icons/lamp.svg";
import heart       from "../assets/icons/heart.svg";
import handshake   from "../assets/icons/handshake.svg";
import security    from "../assets/icons/security.svg";
import developpement from "../assets/icons/developpement.svg";
import world       from "../assets/icons/world.svg";
import check       from "../assets/icons/check.svg";
import calendar    from "../assets/icons/calendar.svg";
import clock       from "../assets/icons/clock.svg";
import cond1       from "../assets/icons/cond1.svg";
import cond2       from "../assets/icons/cond2.svg";
import cond3       from "../assets/icons/cond3.svg";

export const ICON_MAP: Record<string, string> = {
  lamp,
  heart,
  handshake,
  security,
  developpement,
  world,
  check,
  calendar,
  clock,
  cond1,
  cond2,
  cond3,
};

export function DynamicIcon({ name, className = "w-8 h-8 md:w-10 md:h-10" }: { name: string; className?: string }) {
  const src = ICON_MAP[name];
  if (!src) return null;
  return <img src={src} alt={name} className={className} />;
}