"use client";

import { useEffect } from "react";
import { motion, stagger, useAnimate } from "framer-motion";
import { cn } from "@/app/_lib/utils";
import BernkastelCat from "../BernkastelCat";

export const TextGenerateEffect = ({
  words,
  className,
  filter = false,
  duration = 0.45,
}: {
  words: string;
  className?: string;
  filter?: boolean;
  duration?: number;
}) => {
  const [scope, animate] = useAnimate();
  const wordsArray = words.split(" ");

  useEffect(() => {
    if (!scope.current) return;
    animate(
      "span.word-token",
      {
        opacity: 1,
        filter: "blur(0px)",
      },
      {
        duration: duration ? duration : 0.45,
        delay: stagger(0.14),
      }
    );
  }, [animate, duration, filter, scope]);

  const renderWords = () => {
    return (
      <motion.div ref={scope}>
        {wordsArray.map((word, idx) => {
          const cleanWord = word.toLowerCase();
          const isQualityWord = cleanWord.includes("quality");
          const isHighlighted =
            cleanWord.includes("efficiency") || cleanWord.includes("quantity");
          const isAmpersand = cleanWord === "&";

          let wordColor = "var(--quality-color)";
          if (isHighlighted) {
            wordColor = "var(--quantity-color)";
          } else if (isAmpersand) {
            wordColor = "var(--highlight-accent)";
          }

          return (
            <span
              key={word + idx}
              className="relative inline-block mr-[0.26em]"
            >
              {isQualityWord && (
                <span className="absolute bottom-[78%] left-1/2 -translate-x-1/2 z-40">
                  <BernkastelCat location="quality" />
                </span>
              )}
              <motion.span
                className={cn(
                  "word-token opacity-0 transition-colors duration-700",
                  isHighlighted ? "font-extrabold" : "font-bold"
                )}
                style={{
                  color: wordColor,
                }}
              >
                {word}
              </motion.span>
            </span>
          );
        })}
      </motion.div>
    );
  };

  return (
    <div className={cn("font-bold", className)}>
      <div className="mt-2">
        <div>{renderWords()}</div>
      </div>
    </div>
  );
};
