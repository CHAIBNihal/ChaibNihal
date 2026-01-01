"use client";

import { motion, Variants, Transition } from "framer-motion";

export default function StarsBackground() {
  // Animation avec un effet de "scintillement" en plus du déplacement
  const starVariants: Variants = {
    animate: (duration: number) => ({
      backgroundPosition: ["0% 0%", "100% 100%"],
      opacity: [0.3, 0.8, 0.3],
      transition: {
        backgroundPosition: {
          duration: duration,
          repeat: Infinity,
          ease: "linear" as const,
        },
        opacity: {
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut" as const,
          times: [0, 0.5, 1],
        },
      } as Transition,
    }),
  };

  // Animation pour des étoiles filantes occasionnelles
  const shootingStarVariants: Variants = {
    initial: { x: "-100vw", y: 0 },
    animate: {
      x: "100vw",
      y: "100vh",
      transition: {
        x: {
          duration: 1,
          ease: "linear" as const,
          repeat: Infinity,
          repeatDelay: Math.random() * 10 + 5,
        },
        y: {
          duration: 1,
          ease: "linear" as const,
          repeat: Infinity,
          repeatDelay: Math.random() * 10 + 5,
        },
      } as Transition,
    },
  };

  // Créer des étoiles filantes avec des positions aléatoires
  const shootingStars = Array.from({ length: 3 }).map((_, i) => ({
    id: i,
    top: Math.random() * 50,
    left: Math.random() * 50,
  }));

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-black">
      {/* Étoiles filantes */}
      {shootingStars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute h-px w-15 bg-linear-to-r from-transparent via-white to-transparent"
          variants={shootingStarVariants}
          initial="initial"
          animate="animate"
          style={{
            top: `${star.top}%`,
            left: `${star.left}%`,
          }}
        />
      ))}

      {/* Couches d'étoiles fixes avec déplacement */}
      <motion.div
        className="
          absolute inset-0
          bg-[radial-gradient(1px_1px_at_20px_30px,#fff,transparent),
              radial-gradient(1px_1px_at_80px_120px,#fff,transparent),
              radial-gradient(1px_1px_at_140px_60px,#fff,transparent)]
          bg-[size:200px_200px]
          opacity-70
        "
        custom={120}
        variants={starVariants}
        animate="animate"
      />

      <motion.div
        className="
          absolute inset-0
          bg-[radial-gradient(1.5px_1.5px_at_60px_80px,#fff,transparent)]
          bg-[size:300px_300px]
          opacity-50
        "
        custom={180}
        variants={starVariants}
        animate="animate"
      />

      <motion.div
        className="
          absolute inset-0
          bg-[radial-gradient(0.8px_0.8px_at_10px_10px,#fff,transparent)]
          bg-[size:150px_150px]
          opacity-40
        "
        custom={240}
        variants={starVariants}
        animate="animate"
      />
    </div>
  );
}