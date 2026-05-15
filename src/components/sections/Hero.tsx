"use client";

import { motion } from "framer-motion";
import { Typewriter } from "../ui/Typewriter";
import { Button } from "../ui/Button";
import { FileText, ArrowRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import dynamic from "next/dynamic";

const GitHubCalendar = dynamic(
  () => import("react-github-calendar").then((mod) => mod.GitHubCalendar),
  { ssr: false, loading: () => <div className="h-[100px] w-full animate-pulse bg-white/5 rounded-lg" /> }
);

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-20 pb-12 overflow-hidden">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 z-[-1] flex items-center justify-center opacity-20">
        <div className="w-[200vw] h-[200vw] absolute bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_10%,transparent_100%)]"></div>
      </div>

      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <div className="flex items-center gap-2 mb-6">
            <span className="h-2 w-2 rounded-full bg-cyan animate-pulse shadow-[0_0_8px_#00D4FF]" />
            <span className="text-cyan font-mono text-sm tracking-wider uppercase">Open for Opportunities</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold tracking-tighter text-white mb-6 leading-[1.1]">
            DEEPTANGSHU <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40">PAUL</span>
          </h1>

          <div className="text-xl md:text-3xl text-text-muted mb-8 font-light h-12">
            I am a <Typewriter 
              words={["Backend Engineer", "Systems Programmer", "SaaS Builder", "Data Engineer"]} 
              className="font-mono text-cyan" 
            />
          </div>

          <p className="text-lg md:text-xl text-text-muted max-w-2xl mb-12 leading-relaxed">
            CS @ NIT Durgapur · SWE Intern @ MAQ Software · Building at the intersection of systems, data, and product.
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-24">
            <Button size="lg" className="group" onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}>
              View Projects
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <a href="/Resume_Deeptangshu_Paul.pdf" download="Deeptangshu_Paul_Resume.pdf">
              <Button variant="outline" size="lg" className="group">
                <FileText className="mr-2 h-4 w-4 text-violet transition-colors group-hover:text-white" />
                Download Resume
              </Button>
            </a>
            <Button variant="ghost" size="lg" onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
              Let&apos;s Connect
            </Button>
          </div>
        </motion.div>

        {/* GitHub Contribution Graph */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="hidden md:block"
        >
          <div className="glass-card p-6 rounded-2xl inline-block border border-white/5 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan/5 to-violet/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <FaGithub className="h-5 w-5 text-white" />
                <span className="text-sm font-medium text-white">GitHub Contributions</span>
              </div>
              <a href="https://github.com/Deep6908" target="_blank" rel="noopener noreferrer" className="text-xs text-text-muted hover:text-cyan transition-colors">
                @Deep6908
              </a>
            </div>
            <div className="opacity-80 hover:opacity-100 transition-opacity">
              <GitHubCalendar 
                username="Deep6908" 
                colorScheme="dark"
                theme={{
                  dark: ['#111118', '#0e4429', '#006d32', '#26a641', '#39d353'],
                }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
