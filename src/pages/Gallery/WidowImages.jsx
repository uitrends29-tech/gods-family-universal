
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import "../../styles/components/galleries/WidowImages.css";

// Load images through Vite
const widowFiles = import.meta.glob(
  "../../assets/images/ministry/widows/*.{jpg,jpeg,png,webp}",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

// Sort images numerically
const images = Object.entries(widowFiles)
  .sort(([a], [b]) => {
    const getNumber = (path) =>
      Number(path.match(/widow-(\d+)/)?.[1] || 0);

    return getNumber(a) - getNumber(b);
  })
  .map(([path, src], index) => ({
    id: `widow-${index + 1}`,
    src,
    title: "Ministry Among Widows",
  }));

function WidowImages({ limit }) {
  const displayedImages = limit
    ? images.slice(0, limit)
    : images;

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    setCurrent(0);
  }, [limit]);

  useEffect(() => {
    if (displayedImages.length <= 1) return;

    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % displayedImages.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [displayedImages.length]);

  if (!displayedImages.length) {
    return <p>No Ministry Among Widows images found.</p>;
  }

  const previousSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? displayedImages.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % displayedImages.length);
  };

  return (
    <div className="widow-slider">
      <div className="widow-slide">
        <img
          src={displayedImages[current].src}
          alt={displayedImages[current].title}
        />

        <div className="widow-slide-overlay">
          <h3>{displayedImages[current].title}</h3>
        </div>

        {displayedImages.length > 1 && (
          <>
            <button
              className="widow-arrow widow-prev"
              onClick={previousSlide}
              aria-label="Previous image"
            >
              <ChevronLeft />
            </button>

            <button
              className="widow-arrow widow-next"
              onClick={nextSlide}
              aria-label="Next image"
            >
              <ChevronRight />
            </button>
          </>
        )}
      </div>

      {displayedImages.length > 1 && (
        <div className="widow-dots">
          {displayedImages.map((image, index) => (
            <button
              key={image.id}
              className={current === index ? "active" : ""}
              onClick={() => setCurrent(index)}
              aria-label={`Go to image ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default WidowImages;
