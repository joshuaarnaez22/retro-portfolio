"use client";

import { motion } from "framer-motion";

const skills = [
  { category: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind", "Three.js"] },
  { category: "Backend", items: ["Node.js", "PostgreSQL", "Prisma", "Redis", "REST APIs"] },
  { category: "AI/ML", items: ["OpenAI", "Claude", "Gemini", "RAG", "Embeddings"] },
  { category: "Tools", items: ["Git", "Docker", "Vercel", "AWS", "Linux"] },
];

export default function About() {
  return (
    <section id="about" className="py-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="font-retro text-xl tracking-widest mb-2">
            {"// 02. INFO"}
          </p>
          <h2 className="font-pixel text-xl md:text-2xl">ABOUT ME</h2>
          <div className="w-24 h-1 bg-foreground mt-4" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="border-retro-thick p-6 md:p-8 shadow-retro bg-background/80 backdrop-blur-sm">
              <pre className="font-mono-retro text-sm leading-relaxed whitespace-pre-wrap">
{`> LOADING PROFILE...

NAME: Joshua Arnaez
ROLE: Full-Stack Developer
LOCATION: Remote

> MISSION:
Building digital products that
solve real problems. Passionate
about AI integration, clean code,
and creating seamless user
experiences.

> STATUS: Available for projects

> EOF`}
              </pre>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <p className="font-retro text-lg mb-4">{"< SKILLS />"}</p>

            {skills.map((skillGroup, index) => (
              <motion.div
                key={skillGroup.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                className="border-retro p-4 bg-background/80 backdrop-blur-sm"
              >
                <p className="font-pixel text-xs mb-3 text-muted-foreground">
                  [{skillGroup.category.toUpperCase()}]
                </p>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill) => (
                    <span
                      key={skill}
                      className="bg-foreground text-background px-3 py-1 text-xs font-mono-retro"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
