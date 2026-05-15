"use client";

import { motion } from "framer-motion";
import { Button } from "../ui/Button";
import { Mail, Code2 } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export function Contact() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-cyan/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-4xl text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan"></span>
            </span>
            <span className="text-sm font-medium text-white">Available for full-time roles & internships</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-heading font-bold text-white mb-6">
            Let&apos;s build something <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan to-violet">great</span>.
          </h2>

          <p className="text-xl text-text-muted mb-12 max-w-2xl mx-auto">
            Open to full-time roles, internships, and interesting problems. If you&apos;re looking for an engineer who cares about performance and systems, let&apos;s talk.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-16">
            <a href="mailto:pauldeeptangshu981@gmail.com">
              <Button size="lg" className="min-w-[160px]">
                <Mail className="w-5 h-5 mr-2" /> Say Hello
              </Button>
            </a>
          </div>

          <div className="flex items-center justify-center gap-6">
            <a href="https://github.com/Deep6908" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-white transition-colors p-3 bg-white/5 rounded-full hover:bg-white/10">
              <FaGithub className="w-6 h-6" />
              <span className="sr-only">GitHub</span>
            </a>
            <a href="https://linkedin.com/in/deeptangshu-p" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-white transition-colors p-3 bg-white/5 rounded-full hover:bg-white/10">
              <FaLinkedin className="w-6 h-6" />
              <span className="sr-only">LinkedIn</span>
            </a>
            <a href="https://leetcode.com/u/Deeptanshu6908/" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-white transition-colors p-3 bg-white/5 rounded-full hover:bg-white/10">
              <Code2 className="w-6 h-6" />
              <span className="sr-only">LeetCode</span>
            </a>
          </div>
        </motion.div>
      </div>

      <div className="mt-24 text-center border-t border-white/10 pt-8">
        <p className="text-text-muted text-sm">
          Designed & Engineered by Deeptangshu Paul © {new Date().getFullYear()}
        </p>
      </div>
    </section>
  );
}
