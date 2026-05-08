import { cx } from "../../utils/format";

type BadgeTone = "blue" | "green" | "amber" | "red" | "gray" | "purple";

interface BadgeProps {
  children: React.ReactNode;
  tone?: BadgeTone;
}

const toneClass: Record<BadgeTone, string> = {
  blue: "badge-blue",
  green: "badge-green",
  amber: "badge-amber",
  red: "badge-red",
  gray: "badge-gray",
  purple: "badge-purple",
};

export function Badge({ children, tone = "gray" }: BadgeProps) {
  return <span className={cx("badge", toneClass[tone])}>{children}</span>;
}
