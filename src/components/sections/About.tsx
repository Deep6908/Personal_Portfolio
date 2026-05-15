"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "../ui/SectionHeading";
import { Card } from "../ui/Card";
import { Code2, Zap, Brain, Trophy } from "lucide-react";

export function About() {
  const stats = [
    {
      icon: <Brain className="w-5 h-5 text-cyan" />,
      label: "NIT Durgapur '26",
      value: "Computer Science",
    },
    {
      icon: <Trophy className="w-5 h-5 text-violet" />,
      label: "JEE AIR 15,048",
      value: "Top 1.8% of 1M+",
    },
    {
      icon: <Zap className="w-5 h-5 text-cyan" />,
      label: "SIH Finalist",
      value: "Top 100 Nationally",
    },
    {
      icon: <Code2 className="w-5 h-5 text-violet" />,
      label: "SWE Intern",
      value: "MAQ Software",
    },
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeading 
            title="Who Am I" 
            subtitle="I build things that scale. From C++ HTTP servers serving 100k req/sec to SaaS platforms with Stripe billing — I care about performance, correctness, and clean systems thinking."
          />
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="p-6 h-full border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
                  <div className="flex flex-col gap-3">
                    <div className="p-2 rounded-lg bg-white/5 w-fit">
                      {stat.icon}
                    </div>
                    <div>
                      <div className="text-white font-semibold text-lg">{stat.label}</div>
                      <div className="text-text-muted text-sm mt-1">{stat.value}</div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
