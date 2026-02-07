"use client";

import { motion } from "framer-motion";
import { projects } from "@/data/projects";
import { ExternalLink, Github } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="font-retro text-xl tracking-widest mb-2">
            {"// 01. WORK"}
          </p>
          <h2 className="font-pixel text-xl md:text-2xl">PROJECTS</h2>
          <div className="w-24 h-1 bg-foreground mt-4" />
        </motion.div>

        <motion.div
          className="grid gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              variants={itemVariants}
              className="group border-retro-thick p-6 md:p-8 hover:shadow-retro-lg transition-all
                         hover:-translate-x-1 hover:-translate-y-1 bg-background/80 backdrop-blur-sm"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                <div>
                  <span className="font-retro text-lg text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}.
                  </span>
                  <h3 className="font-pixel text-sm md:text-base mt-1">
                    {project.name.toUpperCase()}
                  </h3>
                </div>

                <div className="flex gap-4">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border-retro p-2 hover:bg-foreground hover:text-background transition-colors"
                      aria-label="View on GitHub"
                    >
                      <Github size={20} />
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border-retro p-2 hover:bg-foreground hover:text-background transition-colors"
                      aria-label="View live site"
                    >
                      <ExternalLink size={20} />
                    </a>
                  )}
                </div>
              </div>

              <p className="font-mono-retro text-sm md:text-base mb-6 leading-relaxed">
                {project.description}
              </p>

              <div className="mb-6">
                <p className="font-retro text-sm text-muted-foreground mb-2">
                  {"< TECH STACK />"}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="border-retro px-3 py-1 text-xs font-mono-retro uppercase"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-retro text-sm text-muted-foreground mb-2">
                  {"[ FEATURES ]"}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="font-mono-retro text-xs flex items-center gap-2"
                    >
                      <span className="text-muted-foreground">{">"}</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
