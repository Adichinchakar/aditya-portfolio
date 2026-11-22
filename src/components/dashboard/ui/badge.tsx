"use client";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "success" | "danger" | "info" | "warning" | "neutral";
  size?: "sm" | "md";
}

const VARIANT_STYLES: Record<string, { color: string; bg: string }> = {
  success: { color: "var(--dash-gain)", bg: "var(--dash-gain-bg)" },
  danger: { color: "var(--dash-loss)", bg: "var(--dash-loss-bg)" },
  info: { color: "var(--dash-accent)", bg: "var(--dash-accent-muted)" },
  warning: { color: "#f59e0b", bg: "rgba(245, 158, 11, 0.1)" },
  neutral: { color: "var(--dash-text-muted)", bg: "var(--dash-card)" },
};

export function Badge({ children, variant = "neutral", size = "sm" }: BadgeProps) {
  const styles = VARIANT_STYLES[variant];
  const sizeClasses = size === "sm" ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-1 text-xs";

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md font-semibold ${sizeClasses}`}
      style={{ color: styles.color, background: styles.bg }}
    >
      {children}
    </span>
  );
}
