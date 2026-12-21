export const iconTones = [
  "border-blue-500/30 bg-blue-500/12 text-blue-400",
  "border-cyan-400/30 bg-cyan-400/12 text-cyan-300",
  "border-violet-500/30 bg-violet-500/12 text-violet-400",
  "border-emerald-500/30 bg-emerald-500/12 text-emerald-400",
  "border-amber-400/30 bg-amber-400/12 text-amber-300",
  "border-rose-400/30 bg-rose-400/12 text-rose-300",
] as const;

export const iconTextTones = [
  "text-blue-400",
  "text-cyan-300",
  "text-violet-400",
  "text-emerald-400",
  "text-amber-300",
  "text-rose-300",
] as const;

export function getIconTone(index: number) {
  return iconTones[index % iconTones.length];
}

export function getIconTextTone(index: number) {
  return iconTextTones[index % iconTextTones.length];
}
