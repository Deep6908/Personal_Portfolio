"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "../ui/SectionHeading";
import { Card } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { ExternalLink, Star } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { useEffect, useState } from "react";

interface RepoStats {
  stars: number;
  forks: number;
}

export function Projects() {
  const [httpStats, setHttpStats] = useState<RepoStats | null>(null);

  useEffect(() => {
    // Fetch GitHub stats for the featured project
    fetch("https://api.github.com/repos/Deep6908/HTTP-1.1-Web-Server")
      .then((res) => res.json())
      .then((data) => {
        if (data.stargazers_count !== undefined) {
          setHttpStats({ stars: data.stargazers_count, forks: data.forks_count });
        }
      })
      .catch(console.error);
  }, []);

  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <SectionHeading
          title="Featured Work"
          subtitle="A selection of systems I've built and production applications I've deployed."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 auto-rows-[auto]">
          {/* PROJECT 1: High-Performance HTTP/1.1 Web Server (FEATURED) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="md:col-span-2"
          >
            <Card glowColor="rgba(0, 212, 255, 0.15)" className="p-8 md:p-12 border-cyan/20 bg-gradient-to-br from-surface to-surface/40">
              <div className="flex flex-col md:flex-row gap-8 items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <h3 className="text-2xl md:text-3xl font-bold text-white">HTTP/1.1 Web Server</h3>
                    <Badge variant="cyan">⭐ Featured</Badge>
                  </div>
                  <p className="text-xl text-text-muted mb-6 leading-relaxed">
                    Production-grade multithreaded HTTP server built from scratch in C++17.
                    Achieves 100,000+ req/sec with sub-ms p99 latency.
                  </p>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {["C++17", "POSIX Sockets", "epoll", "Thread Pool", "LRU Cache", "inotify", "Catch2"].map((tech) => (
                      <Badge key={tech} variant="outline">{tech}</Badge>
                    ))}
                  </div>

                  <div className="space-y-2 mb-8 text-text-muted">
                    <p className="flex items-center gap-2"><span className="text-cyan">▹</span> Non-blocking I/O with edge-triggered epoll</p>
                    <p className="flex items-center gap-2"><span className="text-cyan">▹</span> Thread-safe LRU cache with reader-writer locks</p>
                    <p className="flex items-center gap-2"><span className="text-cyan">▹</span> Chunked transfer encoding & Range requests (CDN-like)</p>
                  </div>

                  <div className="flex items-center gap-4">
                    <a href="https://github.com/Deep6908/HTTP-1.1-Web-Server" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white hover:text-cyan transition-colors bg-white/5 px-4 py-2 rounded-md">
                      <FaGithub className="w-5 h-5" />
                      <span>View Source</span>
                    </a>
                    {httpStats && (
                      <div className="flex items-center gap-3 text-text-muted text-sm">
                        <span className="flex items-center gap-1"><Star className="w-4 h-4" /> {httpStats.stars}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="w-full md:w-1/3 flex-shrink-0 flex flex-col items-center justify-center p-6 bg-black/40 rounded-xl border border-white/5">
                  <div className="text-cyan font-mono text-5xl font-bold mb-2">100k+</div>
                  <div className="text-text-muted uppercase tracking-wider text-xs font-semibold">Req / Sec</div>
                  <div className="h-px w-full bg-white/10 my-4"></div>
                  <div className="text-violet font-mono text-4xl font-bold mb-2">&lt;1ms</div>
                  <div className="text-text-muted uppercase tracking-wider text-xs font-semibold">p99 Latency</div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* PROJECT 2: Groovy Bugs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card className="p-8 h-full">
              <h3 className="text-2xl font-bold text-white mb-3">Groovy Bugs</h3>
              <p className="text-text-muted mb-6 flex-1">
                Full-stack e-commerce platform with 30% lower API latency and 15% higher order success rate.
              </p>

              <div className="space-y-2 mb-6 text-sm text-text-muted">
                <p>▹ WhatsApp checkout with Clerk JWT auth &amp; role-based admin access</p>
                <p>▹ html2canvas + Cloudinary live design previews for 6+ categories</p>
                <p>▹ Helmet, CORS &amp; rate-limiting across 10+ protected routes</p>
              </div>

              <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                {["Node.js", "Express", "MongoDB", "React", "Clerk"].map((tech) => (
                  <Badge key={tech} variant="outline">{tech}</Badge>
                ))}
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                <a href="https://github.com/Deep6908/Groovy-Bugs-Ecommerce-website" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-white transition-colors">
                  <FaGithub className="w-5 h-5" />
                </a>
                <a href="https://groovy-bugs-on73.vercel.app/" className="text-text-muted hover:text-cyan transition-colors ml-auto flex items-center gap-1 text-sm font-medium">
                  Live Demo <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </Card>
          </motion.div>

          {/* PROJECT 3: Sommaire AI */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="p-8 h-full">
              <h3 className="text-2xl font-bold text-white mb-3">Sommaire AI</h3>
              <p className="text-text-muted mb-6 flex-1">
                Production PDF Summarizer SaaS. Achieved 40% smaller JS bundle with Next.js 14. Multi-tenant architecture.
              </p>

              <div className="space-y-2 mb-6 text-sm text-text-muted">
                <p>▹ Gemini 2.5 Flash + LangChain PDF pipeline with OpenAI fallback</p>
                <p>▹ Clerk auth, route middleware &amp; subscription-gated dashboard</p>
                <p>▹ Stripe Checkout &amp; Webhook with signature validation</p>
              </div>

              <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                {["Next.js 14", "TypeScript", "PostgreSQL", "LangChain", "Stripe"].map((tech) => (
                  <Badge key={tech} variant="outline">{tech}</Badge>
                ))}
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                <a href="https://github.com/Deep6908/Sommaire-AI-PDF-Summarizer-SaaS-Application" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-white transition-colors">
                  <FaGithub className="w-5 h-5" />
                </a>
                <a href="https://sommaireai-pdf-summarizer.vercel.app/" className="text-text-muted hover:text-violet transition-colors ml-auto flex items-center gap-1 text-sm font-medium">
                  Live Demo <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </Card>
          </motion.div>

          {/* PROJECT 4: Gemini Image Chatbot */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="md:col-span-2"
          >
            <Card className="p-8 border-white/5">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Gemini Image Chatbot</h3>
                  <p className="text-text-muted mb-4 max-w-2xl">
                    AI-powered image analysis with Indian cultural humor — because why not.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">TypeScript</Badge>
                    <Badge variant="outline">Gemini API</Badge>
                    <Badge variant="outline">React</Badge>
                  </div>
                </div>
                <a href="https://github.com/Deep6908/Gemini-Image-Chatbot" target="_blank" rel="noopener noreferrer" className="flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-md bg-white/5 hover:bg-white/10 transition-colors text-white">
                  <FaGithub className="w-4 h-4" /> View Code
                </a>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
