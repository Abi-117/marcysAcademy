
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface HeroSlide {
  _id: string;
  image: string;
  title?: string;
  subtitle?: string;
  isActive: boolean;
  order: number;
}

const API = import.meta.env.VITE_API_URL || "";

const HeroSlider = () => {
  const [heroImages, setHeroImages] = useState<HeroSlide[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);

  // Fetch active hero slides
  useEffect(() => {
    const fetchSlides = async () => {
      try {
        const response = await fetch(
          `${API}/api/hero-slides/active`
        );

        if (!response.ok) {
          throw new Error("Failed to load hero slides");
        }

        const data: HeroSlide[] = await response.json();

        setHeroImages(data);
        setCurrentIndex(0);
      } catch (error) {
        console.error("Hero slider error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSlides();
  }, []);

  // Auto slide every 4 seconds
  useEffect(() => {
    if (heroImages.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [heroImages.length]);

  // Loading or no slides
  if (loading || heroImages.length === 0) {
    return null;
  }

  // Current slide
  const currentSlide = heroImages[currentIndex];

  return (
    <div className="absolute inset-0 overflow-hidden">

      {/* Background Image Slider */}
      <AnimatePresence mode="wait">
        <motion.img
          key={currentSlide._id}
          src={currentSlide.image}
          alt={currentSlide.title || "Marcys Academy"}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{
            duration: 1.5,
            ease: "easeInOut",
          }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </AnimatePresence>

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-background/35 to-background/10" />

      <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-background/10" />

      {/* Slide indicators */}
      {heroImages.length > 1 && (
        <div className="absolute bottom-32 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {heroImages.map((slide, index) => (
            <button
              key={slide._id}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-500 ${
                index === currentIndex
                  ? "w-8 bg-gold shadow-[0_0_10px_hsl(43_72%_49%/0.5)]"
                  : "bg-gold/30 hover:bg-gold/50"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default HeroSlider;
