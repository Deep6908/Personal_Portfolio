"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading } from "../ui/SectionHeading";
import {
  SiC, SiCplusplus, SiPython, SiTypescript, SiJavascript,
  SiNodedotjs, SiExpress, SiFastapi,
  SiApachespark, SiDatabricks, SiDocker, SiKubernetes,
  SiPostgresql, SiMongodb, SiMysql, SiRedis
} from "react-icons/si";
import { Cloud } from "lucide-react";

type Category = "All" | "Languages" | "Backend" | "Data & Cloud" | "Databases" | "CS Core";

const CIRCUMFERENCE = 2 * Math.PI * 26; // r=26

interface Skill {
  name: string;
  icon: React.ReactNode;
  category: Category;
  proficiency: number;
  color: string;
}

const skills: Skill[] = [
  // Languages
  { name: "C++",        icon: <SiCplusplus className="w-7 h-7" />,  category: "Languages",   proficiency: 95, color: "#00D4FF" },
  { name: "Python",     icon: <SiPython className="w-7 h-7" />,      category: "Languages",   proficiency: 90, color: "#00D4FF" },
  { name: "TypeScript", icon: <SiTypescript className="w-7 h-7" />,  category: "Languages",   proficiency: 85, color: "#00D4FF" },
  { name: "JavaScript", icon: <SiJavascript className="w-7 h-7" />,  category: "Languages",   proficiency: 85, color: "#00D4FF" },
  { name: "C",          icon: <SiC className="w-7 h-7" />,           category: "Languages",   proficiency: 80, color: "#00D4FF" },

  // Backend
  { name: "Node.js",       icon: <SiNodedotjs className="w-7 h-7" />, category: "Backend", proficiency: 90, color: "#7C3AED" },
  { name: "Express.js",    icon: <SiExpress className="w-7 h-7" />,   category: "Backend", proficiency: 90, color: "#7C3AED" },
  { name: "FastAPI",       icon: <SiFastapi className="w-7 h-7" />,   category: "Backend", proficiency: 85, color: "#7C3AED" },
  { name: "REST APIs",     icon: <span className="text-xs font-bold font-mono leading-none">REST</span>, category: "Backend", proficiency: 95, color: "#7C3AED" },
  { name: "Microservices", icon: <span className="text-sm font-bold font-mono leading-none">μS</span>,   category: "Backend", proficiency: 85, color: "#7C3AED" },

  // Data & Cloud
  { name: "PySpark",    icon: <SiApachespark className="w-7 h-7" />, category: "Data & Cloud", proficiency: 85, color: "#60A5FA" },
  { name: "Databricks", icon: <SiDatabricks className="w-7 h-7" />,  category: "Data & Cloud", proficiency: 80, color: "#60A5FA" },
  { name: "Azure DevOps",icon: <Cloud className="w-7 h-7" />,        category: "Data & Cloud", proficiency: 75, color: "#60A5FA" },
  { name: "Docker",     icon: <SiDocker className="w-7 h-7" />,      category: "Data & Cloud", proficiency: 80, color: "#60A5FA" },
  { name: "Kubernetes", icon: <SiKubernetes className="w-7 h-7" />,  category: "Data & Cloud", proficiency: 70, color: "#60A5FA" },
  { name: "CI/CD",      icon: <span className="text-xs font-bold font-mono leading-none">CI/CD</span>, category: "Data & Cloud", proficiency: 85, color: "#60A5FA" },

  // Databases
  { name: "PostgreSQL", icon: <SiPostgresql className="w-7 h-7" />, category: "Databases", proficiency: 90, color: "#34D399" },
  { name: "MongoDB",    icon: <SiMongodb className="w-7 h-7" />,    category: "Databases", proficiency: 85, color: "#34D399" },
  { name: "Redis",      icon: <SiRedis className="w-7 h-7" />,      category: "Databases", proficiency: 80, color: "#34D399" },
  { name: "MySQL",      icon: <SiMysql className="w-7 h-7" />,      category: "Databases", proficiency: 85, color: "#34D399" },

  // CS Core
  { name: "OS",                 icon: <span className="text-xs font-bold font-mono leading-none">OS</span>,  category: "CS Core", proficiency: 95, color: "#FBBF24" },
  { name: "Computer Networks",  icon: <span className="text-xs font-bold font-mono leading-none">CN</span>,  category: "CS Core", proficiency: 90, color: "#FBBF24" },
  { name: "Distributed Systems",icon: <span className="text-xs font-bold font-mono leading-none">DS</span>,  category: "CS Core", proficiency: 85, color: "#FBBF24" },
  { name: "DSA",                icon: <span className="text-xs font-bold font-mono leading-none">DSA</span>, category: "CS Core", proficiency: 95, color: "#FBBF24" },
];

const categories: Category[] = ["All", "Languages", "Backend", "Data & Cloud", "Databases", "CS Core"];

function SkillCard({ skill }: { skill: Skill }) {
  const dashOffset = CIRCUMFERENCE - (CIRCUMFERENCE * skill.proficiency) / 100;

  return (
    <div className="relative glass-card rounded-xl overflow-hidden group border border-white/5 bg-surface/30 hover:bg-surface/50 transition-all duration-300 flex flex-col items-center justify-center p-5 h-[148px] cursor-default">
      {/* Icon + Ring container */}
      <div className="relative flex items-center justify-center w-[60px] h-[60px] mb-3 flex-shrink-0">
        {/* SVG Ring — fills the container exactly */}
        <svg
          viewBox="0 0 60 60"
          className="absolute inset-0 w-full h-full -rotate-90"
        >
          {/* Background track */}
          <circle
            cx="30" cy="30" r="26"
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="2.5"
          />
          {/* Proficiency arc */}
          <circle
            cx="30" cy="30" r="26"
            fill="none"
            stroke={skill.color}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={dashOffset}
            style={{ transition: "stroke-dashoffset 1s ease-out" }}
          />
        </svg>

        {/* Icon — centered, sits on top of SVG */}
        <div className="relative z-10 flex items-center justify-center text-white/70 group-hover:text-white transition-colors">
          {skill.icon}
        </div>
      </div>

      {/* Skill name */}
      <span className="text-xs font-medium text-text-muted group-hover:text-white transition-colors text-center leading-tight max-w-[90px]">
        {skill.name}
      </span>

      {/* Hover glow */}
      <div
        className="pointer-events-none absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: `radial-gradient(circle at center, ${skill.color}18, transparent 70%)` }}
      />
    </div>
  );
}

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filteredSkills = skills.filter(
    (skill) => activeCategory === "All" || skill.category === activeCategory
  );

  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <SectionHeading
          title="Technical Arsenal"
          subtitle="A visual map of my technical proficiencies and core engineering knowledge."
        />

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-cyan text-background shadow-[0_0_15px_rgba(0,212,255,0.4)]"
                  : "bg-white/5 text-text-muted hover:bg-white/10 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.div
                layout
                key={skill.name}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.25 }}
              >
                <SkillCard skill={skill} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
