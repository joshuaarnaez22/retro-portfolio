"use client";

import { motion } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t-2 border-foreground py-8 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-mono-retro text-xs text-muted-foreground"
          >
            {`> ${currentYear} JOSHUA ARNAEZ. ALL RIGHTS RESERVED.`}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-retro text-sm"
          >
            {"[ DESIGNED & BUILT WITH <3 ]"}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-mono-retro text-xs text-muted-foreground cursor-blink"
          >
            {"SYSTEM.EXIT(0)"}
          </motion.p>
        </div>
      </div>
    </footer>
  );
}
