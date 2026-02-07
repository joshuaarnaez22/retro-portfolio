"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center">
      <div className="relative z-10 text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-retro text-xl md:text-2xl mb-4 tracking-widest">
            {"// WELCOME TO MY PORTFOLIO"}
          </p>
        </motion.div>

        <motion.h1
          className="font-pixel text-2xl md:text-4xl lg:text-5xl mb-6 leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          JOSHUA ARNAEZ
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <p className="font-mono-retro text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Full-Stack Developer crafting digital experiences with code
          </p>
        </motion.div>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <a
            href="#projects"
            className="border-retro-thick px-8 py-4 font-mono-retro text-sm uppercase tracking-wider
                       hover:bg-foreground hover:text-background transition-colors shadow-retro
                       hover:shadow-none hover:translate-x-1 hover:translate-y-1 bg-background"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="border-retro px-8 py-4 font-mono-retro text-sm uppercase tracking-wider
                       hover:bg-foreground hover:text-background transition-colors bg-background"
          >
            Contact Me
          </a>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="font-retro text-2xl"
        >
          [SCROLL DOWN]
        </motion.div>
      </motion.div>
    </section>
  );
}
