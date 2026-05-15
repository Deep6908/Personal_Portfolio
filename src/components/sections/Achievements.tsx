"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { SectionHeading } from "../ui/SectionHeading";
import { Card } from "../ui/Card";
import { Target, Beaker, Mic } from "lucide-react";
import { SiLeetcode } from "react-icons/si";

interface DsaStats {
  total: number;
  lcSolved: number;
  easy: number;
  medium: number;
  hard: number;
  cfSolved: number;
  gfgSolved: number;
  lcRating: number;
  activeDays: number;
}

export function Achievements() {
  const [stats, setStats] = useState<DsaStats | null>(null);

  useEffect(() => {
    fetch("/api/dsa-stats")
      .then((r) => r.json())
      .then((data: DsaStats) => setStats(data))
      .catch(() => {/* API route has fallback, so this shouldn't happen */ });
  }, []);

  const Skeleton = () => (
    <span className="inline-block w-8 h-4 bg-white/10 rounded animate-pulse align-middle" />
  );
  return (
    <section id="achievements" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <SectionHeading title="Honors &amp; Awards" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">

          {/* Smart India Hackathon */}
          <motion.div
            className="h-full"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0 }}
          >
            <Card className="p-6 h-full border-white/5 bg-surface/30 hover:bg-surface/50 transition-colors">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-white/5 shrink-0">
                  <Target className="w-6 h-6 text-cyan" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">Smart India Hackathon 2023 Finalist</h3>
                  <p className="text-text-muted">Top 100 nationally out of 50,000+ participating teams.</p>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* DSA Stats */}
          <motion.div
            className="h-full"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card className="p-6 h-full border-white/5 bg-surface/30 hover:bg-surface/50 transition-colors">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-white/5 shrink-0">
                  <SiLeetcode className="w-6 h-6 text-[#FFA116]" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl font-bold text-white mb-2">DSA Problem Solving</h3>
                  {/* Total + rating row */}
                  <div className="flex flex-wrap gap-x-4 gap-y-1 mb-1.5">
                    <span className="text-sm font-mono font-bold text-cyan">
                      {stats ? stats.total : <Skeleton />}{" "}
                      <span className="text-text-muted font-normal">total solved</span>
                    </span>
                    <span className="text-sm font-mono font-bold text-violet">
                      {stats ? stats.lcRating : <Skeleton />}{" "}
                      <span className="text-text-muted font-normal">LC rating</span>
                    </span>
                  </div>
                  {/* Per-platform breakdown */}
                  <div className="flex gap-3 text-xs font-mono text-text-muted">
                    <span>LC <span className="text-white/70">{stats ? stats.lcSolved : <Skeleton />}</span></span>
                    <span>CF <span className="text-white/70">{stats ? stats.cfSolved : <Skeleton />}</span></span>
                    <span>GFG <span className="text-white/70">{stats ? stats.gfgSolved : <Skeleton />}</span></span>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* INCHO */}
          <motion.div
            className="h-full"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="p-6 h-full border-white/5 bg-surface/30 hover:bg-surface/50 transition-colors">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-white/5 shrink-0">
                  <Beaker className="w-6 h-6 text-cyan" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">INCHO 2022 Qualifier</h3>
                  <p className="text-text-muted">National Chemistry Olympiad qualifier (HBCSE &amp; IAPT).</p>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Operations & PR Head */}
          <motion.div
            className="h-full"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card className="p-6 h-full border-white/5 bg-surface/30 hover:bg-surface/50 transition-colors">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-white/5 shrink-0">
                  <Mic className="w-6 h-6 text-violet" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">Operations &amp; PR Head</h3>
                  <p className="text-text-muted">SPIC MACAY NIT Durgapur. Managed 5+ events with 1000+ attendees.</p>
                </div>
              </div>
            </Card>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
