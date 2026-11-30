
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const API_URL = (import.meta.env.VITE_API_URL ?? "").replace(/\/$/, "");

interface GoldenTalesDescriptionData {
  image: string;
  heading: string;
  description1: string;
  description2: string;
  description3: string;
  buttonText: string;
  phone: string;
  isActive: boolean;
}

const defaultData: GoldenTalesDescriptionData = {
  image: "",
  heading: "Golden Tales – Story Academy",
  description1: "",
  description2: "",
  description3: "",
  buttonText: "Book Now",
  phone: "9840198348",
  isActive: true,
};

const GoldenTalesDescription = () => {
  const [data, setData] =
    useState<GoldenTalesDescriptionData>(defaultData);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const res = await fetch(
          `${API_URL}/api/golden-tales-description`
        );

        if (!res.ok) throw new Error("Fetch failed");

        const result = await res.json();

        setData({
          ...defaultData,
          ...result,
        });
      } catch (error) {
        console.error("Golden Tales Description:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchContent();
  }, []);

  if (loading || !data.isActive) return null;

  const handleBookNow = () => {
    const phone = data.phone.replace(/[^\d+]/g, "");

    if (phone) {
      window.location.href = `tel:${phone}`;
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#1c1c1c] px-5 py-16 sm:px-8 lg:px-12">

      <div className="mx-auto max-w-7xl">

        {/* TEXT LEFT - IMAGE RIGHT */}

        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">

          {/* LEFT CONTENT */}

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col justify-center"
          >

            <h2 className="mb-6 font-serif text-3xl font-bold leading-tight text-[#e3b32c] sm:text-4xl lg:text-5xl whitespace-pre-line">
              {data.heading}
            </h2>

            {data.description1 && (
              <p className="whitespace-pre-line text-justify text-base leading-8 text-gray-300 sm:text-lg">
                {data.description1}
              </p>
            )}

            {data.description2 && (
              <p className="mt-6 whitespace-pre-line text-justify text-base leading-8 text-gray-300 sm:text-lg">
                {data.description2}
              </p>
            )}

            {data.description3 && (
              <p className="mt-6 whitespace-pre-line text-justify text-base leading-8 text-gray-300 sm:text-lg">
                {data.description3}
              </p>
            )}

            {/* BOOK NOW */}

            <div className="mt-8">

              <Button
                onClick={handleBookNow}
                size="lg"
                className="h-14 rounded-xl bg-[#d9a520] px-10 text-lg font-bold text-black hover:bg-[#efc345]"
              >
                {data.buttonText}
                <ArrowRight className="ml-3 h-5 w-5" />
              </Button>

            </div>

          </motion.div>

          {/* RIGHT IMAGE */}

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex justify-center"
          >
            {data.image && (
              <img
                src={data.image}
                alt={data.heading}
                className="w-full max-w-[650px] rounded-3xl object-cover shadow-2xl"
              />
            )}
          </motion.div>

        </div>

      </div>

    </section>
  );
};

export default GoldenTalesDescription;
