
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

// Replace this path with your actual Golden Tales image
import goldenTalesImage from "@/assets/golden-tales.png";

const GoldenTalesDescription = () => {
  const phoneNumber = "9840198348";

  const handleBookNow = () => {
    window.location.href = `tel:${phoneNumber}`;
  };

  return (
    <section className="relative overflow-hidden bg-[#1c1c1c] px-5 py-16 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">

        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">

          {/* LEFT - GOLDEN TALES IMAGE */}

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex justify-center"
          >
            <img
              src={goldenTalesImage}
              alt="Marcys Academy Golden Tales Story Academy"
              className="w-full max-w-[650px] rounded-3xl object-cover shadow-2xl"
            />
          </motion.div>

          {/* RIGHT - DESCRIPTION */}

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col justify-center"
          >

            {/* Heading */}

            <h2 className="mb-6 font-serif text-3xl font-bold leading-tight text-[#e3b32c] sm:text-4xl lg:text-5xl">
              Golden Tales – Story Academy
            </h2>

            {/* Description 1 */}

            <p className="text-justify text-base leading-8 text-gray-300 sm:text-lg">
              Golden Tales is Marcys Academy's creative storytelling program
              designed to nurture young minds through the magical world of
              stories. This engaging journey helps children develop language
              skills, creativity, imagination, confidence and expressive
              communication through storytelling, role-play and stage performance.
            </p>

            {/* Description 2 */}

            <p className="mt-6 text-justify text-base leading-8 text-gray-300 sm:text-lg">
              Through interactive sessions, children explore stories, build
              imaginative ideas, learn expressive storytelling techniques and
              bring characters to life. The program encourages children to speak
              confidently, express emotions, communicate creatively and develop
              a love for storytelling.
            </p>

            {/* Description 3 */}

            <p className="mt-6 text-justify text-base leading-8 text-gray-300 sm:text-lg">
              Our structured learning journey includes Story Exploration,
              Imagination Building, Expression Techniques, Character Role-Play
              and Stage Storytelling, helping every child grow into a confident
              storyteller.
            </p>

            {/* CTA */}

            <div className="mt-8">
              <Button
                onClick={handleBookNow}
                size="lg"
                className="h-14 rounded-xl bg-[#d9a520] px-10 text-lg font-bold text-black hover:bg-[#efc345]"
              >
                Book Now
                <ArrowRight className="ml-3 h-5 w-5" />
              </Button>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default GoldenTalesDescription;
