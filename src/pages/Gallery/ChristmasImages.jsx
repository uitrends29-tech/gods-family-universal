
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import "../../styles/components/galleries/ChristmasImages.css";

// Load images through Vite
const christmasFiles = import.meta.glob(
  "../../assets/images/ministry/christmas/*.{jpg,jpeg,png,webp}",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

// Sort images numerically
const images = Object.entries(christmasFiles)
  .sort(([a], [b]) => {
    const getNumber = (path) =>
      Number(path.match(/christmas-(\d+)/)?.[1] || 0);

    return getNumber(a) - getNumber(b);
  })
  .map(([path, src], index) => ({
    id: `christmas-${index + 1}`,
    src,
    title: "Christmas Program",
  }));

function ChristmasImages({ limit }) {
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
    return <p>No Christmas Program images found.</p>;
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
    <div className="christmas-slider">
      <div className="christmas-slide">
        <img
          src={displayedImages[current].src}
          alt={displayedImages[current].title}
        />

        <div className="christmas-slide-overlay">
          <h3>{displayedImages[current].title}</h3>
        </div>

        {displayedImages.length > 1 && (
          <>
            <button
              className="christmas-arrow christmas-prev"
              onClick={previousSlide}
              aria-label="Previous image"
            >
              <ChevronLeft />
            </button>

            <button
              className="christmas-arrow christmas-next"
              onClick={nextSlide}
              aria-label="Next image"
            >
              <ChevronRight />
            </button>
          </>
        )}
      </div>

      {displayedImages.length > 1 && (
        <div className="christmas-dots">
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

export default ChristmasImages;
