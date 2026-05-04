interface ProgressBarProps {
  value: number;
  color?: string;
  size?: "sm" | "md";
}

export default function ProgressBar({
  value,
  color,
  size = "md",
}: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div
      className={`w-full rounded-full overflow-hidden bg-background-elevated ${
        size === "sm" ? "h-1.5" : "h-2.5"
      }`}
    >
      <div
        className="h-full rounded-full transition-all duration-500 ease-out"
        style={{
          width: `${clamped}%`,
          backgroundColor: color || "var(--accent)",
        }}
      />
    </div>
  );
}
