// One unit is the original Zoubi-to-Albarka scroll distance.
export const chapters = [
  { id: "albarka", enter: 0, start: 0, end: 1, fadeIn: [0.48, 0.69] },
  {
    id: "alwazn-althamin",
    enter: 1.12,
    start: 1.55,
    end: 2.4,
    fadeIn: [1.38, 1.55],
  },
] as const;

export const handoff = [chapters[1].enter, chapters[1].start] as const;
export const duration = chapters[chapters.length - 1].end + 0.12;
export const scrollHeight = `calc(100svh - 80px + ${duration * 121.5}svh + ${duration * 72}px)`;

export function localTime(value: number, start: number, end: number) {
  return Math.max(0, Math.min(1, (value - start) / (end - start)));
}

export type Placement = [number, number, number];
export type CompanyShot = { time: () => number; position: Placement };
