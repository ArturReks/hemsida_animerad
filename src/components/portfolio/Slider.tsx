import { useState, type CSSProperties } from "react";

type SliderProps = {
  slides: string[];
  label: string;
  /** Show images uncropped and in colour (presentation slides). */
  plain?: boolean;
  editorial?: boolean;
  slideStyle?: CSSProperties;
  style?: CSSProperties;
  onSlideClick?: (index: number) => void;
};

export function Slider({ slides, label, plain, editorial, slideStyle, style, onSlideClick }: SliderProps) {
  const [index, setIndex] = useState(0);
  const total = slides.length;
  const move = (dir: number) => setIndex((i) => (i + dir + total) % total);

  return (
    <div className={["slider", plain ? "plain" : "", editorial ? "editorial" : ""].filter(Boolean).join(" ")} style={style} role="group" aria-label={label}>
      <div className="slider-window">
      <div className="slider-track" style={{ transform: `translateX(-${index * 100}%)` }}>
        {slides.map((src, i) =>
          onSlideClick ? (
            <button
              type="button"
              key={src}
              className={i === index ? "slide current" : "slide"}
              style={{ cursor: "zoom-in", ...slideStyle }}
              aria-label={`Enlarge ${label} image ${i + 1}`}
              tabIndex={i === index ? 0 : -1}
              onClick={() => onSlideClick(i)}
            >
              <img src={src} alt="" loading="lazy" />
            </button>
          ) : (
            <div className={i === index ? "slide current" : "slide"} key={src} style={slideStyle}>
              <img src={src} alt={`${label} ${i + 1}`} loading="lazy" />
            </div>
          ),
        )}
      </div>
      </div>
      <div className="slider-navigation">
      <button type="button" className="slider-btn prev" aria-label="Previous image" onClick={() => move(-1)}>
        {editorial ? "← Previous" : "←"}
      </button>
      <button type="button" className="slider-btn next" aria-label="Next image" onClick={() => move(1)}>
        {editorial ? "Next →" : "→"}
      </button>
      <div className="slider-counter" aria-live="polite">
        {index + 1} / {total}
      </div>
      </div>
    </div>
  );
}
