import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { globeLocations } from "./globeLocations";
import "./LocationGlobe.css";

// The globe code is only downloaded when this section gets close to the screen,
// so it never slows down the first load of your page.
const LocationGlobe = lazy(() => import("./LocationGlobe"));

export function GlobeSection({
  title = (
    <>
      Our Presence Across <span className="lg-gold">India.</span>
    </>
  ),
  subtitle = "Building trust, city by city.",
}) {
  const placeholderRef = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = placeholderRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" }, // start loading a little before it scrolls into view
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const placeholder = <div ref={placeholderRef} className="lg-root lg-section-globe" />;

  return (
    <section className="lg-section">
      <div>
        <h2 className="lg-section-title">{title}</h2>
        <p className="lg-section-sub">{subtitle}</p>
      </div>
      {show ? (
        <Suspense fallback={placeholder}>
          <LocationGlobe locations={globeLocations} className="lg-section-globe" />
        </Suspense>
      ) : (
        placeholder
      )}
    </section>
  );
}

export default GlobeSection;
