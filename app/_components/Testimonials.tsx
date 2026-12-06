"use client";

import AnimatedParagraph from "@/app/_components/AnimatedParagraph";
import ScrollRevealHeading from "@/app/_components/ScrollRevealHeading";
import { testimonialItems } from "@/app/_lib/constants";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";

const Testimonials = () => {
  const [curIndex, setCurIndex] = useState(0);
  const { ref, inView } = useInView({
    triggerOnce: false,
    threshold: 0.4,
  });

  const goToTestimonial = (index: number) => {
    setCurIndex(index);
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (inView) {
      interval = setInterval(() => {
        setCurIndex((prevIndex) =>
          prevIndex === testimonialItems.length - 1 ? 0 : prevIndex + 1
        );
      }, 10000);
    }

    return () => clearInterval(interval);
  }, [curIndex, inView]);

  const currentTestimonial = testimonialItems[curIndex];

  return (
    <section
      ref={ref}
      aria-label="Testimonials"
      className="mb-28 sm:mb-32 space-y-8 relative z-10"
    >
      <div className="text-center">
        <ScrollRevealHeading
          as="h2"
          className="text-3xl min-[430px]:text-4xl md:text-5xl font-bold tracking-tight"
        >
          Testimonials
        </ScrollRevealHeading>
      </div>

      <div className="glass-surface p-8 sm:p-14 space-y-8">
        <motion.div
          className="flex justify-center items-center gap-2 sm:gap-2.5"
          key={`stars-${curIndex}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          {Array.from({ length: currentTestimonial.stars }).map((_, index) => (
            <Star
              key={index}
              fill="currentColor"
              strokeWidth={0}
              className="size-8 sm:size-10 transition-colors duration-700"
              style={{ color: "var(--primary-accent)" }}
            />
          ))}
        </motion.div>

        <motion.div
          key={`description-${curIndex}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <AnimatedParagraph paragraph={currentTestimonial.description} />
        </motion.div>

        <motion.div
          className="flex items-center justify-center gap-4"
          key={`avatar-${curIndex}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <div
            className="rounded-full overflow-hidden inline-block border-2"
            style={{ borderColor: "var(--primary-accent)" }}
          >
            <Image
              src={currentTestimonial.image}
              alt={currentTestimonial.name}
              width={56}
              height={56}
              referrerPolicy="no-referrer"
              className="object-cover size-14"
            />
          </div>
          <div>
            <h3
              className="text-lg font-semibold transition-colors duration-700"
              style={{ color: "var(--text-primary)" }}
            >
              {currentTestimonial.name}
            </h3>
            <p
              className="text-sm font-medium transition-colors duration-700"
              style={{ color: "var(--primary-accent)" }}
            >
              {currentTestimonial.proffesion}
            </p>
          </div>
        </motion.div>

        <div className="flex justify-center items-center gap-2">
          {testimonialItems.map((testimonial, i) => (
            <button
              key={testimonial.id}
              type="button"
              aria-label={`View testimonial ${i + 1}`}
              onClick={() => goToTestimonial(i)}
              className="w-12 h-1.5 rounded-full transition-all duration-500 cursor-pointer"
              style={{
                backgroundColor:
                  curIndex === i
                    ? "var(--primary-accent)"
                    : "var(--glass-border)",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
