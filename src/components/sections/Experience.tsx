"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "../ui/SectionHeading";
import { Card } from "../ui/Card";

export function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <SectionHeading title="Experience" />

        <div className="relative pl-8 md:pl-0">
          {/* Timeline Line */}
          <div className="hidden md:block absolute left-[50%] top-0 bottom-0 w-px bg-white/10 -translate-x-1/2"></div>
          <div className="md:hidden absolute left-0 top-0 bottom-0 w-px bg-white/10"></div>

          {/* Timeline Item */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="relative flex flex-col md:flex-row justify-between w-full mb-12"
          >
            {/* Timeline Dot */}
            <div className="absolute left-[-32px] md:left-[50%] top-6 md:-translate-x-1/2 w-4 h-4 rounded-full bg-surface border-2 border-cyan z-10 shadow-[0_0_10px_rgba(0,212,255,0.5)]"></div>

            {/* Left Side (Date & Role) */}
            <div className="md:w-[45%] md:text-right pr-8 pb-4 md:pb-0">
              <div className="text-cyan font-mono text-sm mb-2">Jan 2026 – Present</div>
              <h3 className="text-xl md:text-2xl font-bold text-white">Software Engineering Intern</h3>
              <div className="text-violet font-medium mt-1 text-lg">MAQ Software</div>
              <div className="text-text-muted mt-2">Data & Backend Engineering</div>
            </div>

            {/* Right Side (Content) */}
            <div className="md:w-[45%] md:pl-8">
              <Card className="p-6">
                <ul className="space-y-3 text-text-muted">
                  <li className="flex items-start">
                    <span className="mr-3 mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cyan"></span>
                    <span>Built and optimized REST APIs & microservices on Azure DevOps CI/CD infrastructure.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cyan"></span>
                    <span>Engineered PySpark + Databricks ETL pipelines to process large-scale data sets efficiently.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cyan"></span>
                    <span>Identified and resolved critical performance bottlenecks, reducing query latency and resource utilization.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cyan"></span>
                    <span>Actively participated in Agile sprints, contributing to architectural decisions and code reviews.</span>
                  </li>
                </ul>
              </Card>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
