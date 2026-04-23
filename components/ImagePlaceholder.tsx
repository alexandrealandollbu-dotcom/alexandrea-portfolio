interface ImagePlaceholderProps {
  label: string;
  /** CSS aspect-ratio value, e.g. "3/4", "16/9", "1/1" */
  aspectRatio?: string;
  className?: string;
}

/** Drop-in placeholder. Replace with <img> or next/image when assets are ready. */
export default function ImagePlaceholder({
  label,
  aspectRatio = "4/3",
  className = "",
}: ImagePlaceholderProps) {
  return (
    /* IMAGE PLACEHOLDER — replace with actual <img> or <Image> when assets ready */
    <div
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
      style={{ aspectRatio, background: "#f5f0f0" }}
    >
      <span
        className="text-center px-4 py-2"
        style={{
          color: "#C4909A",
          fontSize: "0.6875rem",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          fontFamily: "var(--dm-sans-font), 'DM Sans', sans-serif",
        }}
      >
        {label}
      </span>
    </div>
  );
}
