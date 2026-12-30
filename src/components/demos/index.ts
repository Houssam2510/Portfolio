import type { ComponentType } from "react";
import CarrivDemo from "./CarrivDemo";
import RadarDemo from "./RadarDemo";
import RempartDemo from "./RempartDemo";
import SanadeDemo from "./SanadeDemo";
import TatamiDemo from "./TatamiDemo";

/** La démo de chaque projet. `hint` pointe vers son texte dans content.demos. */
export const demos: Record<
  string,
  { Demo: ComponentType; hint: "tatami" | "radar" | "rempart" | "carriv" | "sanade" }
> = {
  tatami: { Demo: TatamiDemo, hint: "tatami" },
  "job-radar": { Demo: RadarDemo, hint: "radar" },
  rempart: { Demo: RempartDemo, hint: "rempart" },
  carriv: { Demo: CarrivDemo, hint: "carriv" },
  sanade: { Demo: SanadeDemo, hint: "sanade" },
};
