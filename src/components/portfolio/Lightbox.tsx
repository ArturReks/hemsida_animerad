import { useEffect } from "react";

type LightboxProps = {
  images: string[];
  index: number;
  caption: string;
  onShift: (dir: number) => void;
  onClose: () => void;
};

/** Full-screen image viewer with arrow-key navigation; click the backdrop or press Escape to close. */
export function Lightbox({ images, index, caption, onShift, onClose }: LightboxProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") onShift(1);
      if (e.key === "ArrowLeft") onShift(-1);
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [onShift, onClose]);

  const src = images[index];
  if (!src) return null;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button type="button" className="lightbox-close" onClick={onClose}>
        ✕ close
      </button>
      <button type="button" className="lb-arrow prev" aria-label="Previous image" onClick={() => onShift(-1)}>
        ←
      </button>
      <img src={src} alt="" />
      <div className="lightbox-caption">{caption}</div>
      <button type="button" className="lb-arrow next" aria-label="Next image" onClick={() => onShift(1)}>
        →
      </button>
    </div>
  );
}
