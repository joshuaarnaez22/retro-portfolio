"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";

const socials = [
  {
    name: "GitHub",
    icon: Github,
    href: "https://github.com/joshuaarnaez22",
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    href: "https://linkedin.com/in/joshuaarnaez",
  },
  {
    name: "Twitter",
    icon: Twitter,
    href: "https://twitter.com/joshuaarnaez",
  },
  {
    name: "Email",
    icon: Mail,
    href: "mailto:hello@joshuaarnaez.dev",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-4 md:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="font-retro text-xl tracking-widest mb-2">
            {"// 03. CONNECT"}
          </p>
          <h2 className="font-pixel text-xl md:text-2xl">GET IN TOUCH</h2>
          <div className="w-24 h-1 bg-foreground mt-4 mx-auto" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="border-retro-thick p-8 md:p-12 shadow-retro-lg mb-12 bg-background/80 backdrop-blur-sm"
        >
          <pre className="font-mono-retro text-sm md:text-base leading-relaxed mb-8">
{`> ESTABLISHING CONNECTION...
> STATUS: READY TO RECEIVE

Have a project in mind or just
want to say hello? I'm always
open to discussing new ideas
and opportunities.

> AWAITING INPUT_`}
          </pre>

          <a
            href="mailto:hello@joshuaarnaez.dev"
            className="inline-block border-retro-thick px-8 py-4 font-mono-retro text-sm uppercase tracking-wider
                       hover:bg-foreground hover:text-background transition-colors shadow-retro
                       hover:shadow-none hover:translate-x-1 hover:translate-y-1"
          >
            Send Message
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p className="font-retro text-lg mb-6">{"< FIND ME ONLINE />"}</p>
          <div className="flex justify-center gap-4">
            {socials.map((social) => (
              <motion.a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="border-retro p-4 hover:bg-foreground hover:text-background transition-colors
                           shadow-retro hover:shadow-none hover:translate-x-1 hover:translate-y-1 bg-background/80 backdrop-blur-sm"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label={social.name}
              >
                <social.icon size={24} />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
