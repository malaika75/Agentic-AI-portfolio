"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Award } from "lucide-react";

const experiences = [
  {
    type: "education",
    icon: GraduationCap,
    title: "AI & Full-Stack Development",
    organization: "Self-Taught & Online Courses",
    period: "2023 - Present",
    description: "Specialized in Agentic AI, MCP architecture, and modern full-stack development with Next.js, FastAPI, and PostgreSQL.",
    highlights: [
      "Built 4+ production-grade autonomous AI systems",
      "Mastered RAG pipelines and multi-agent orchestration",
      "Expert in tool calling and function execution",
      "Local LLM deployment and optimization"
    ]
  },
  {
    type: "project",
    icon: Briefcase,
    title: "Agentic AI Developer",
    organization: "Independent Projects",
    period: "2024 - Present",
    description: "Building autonomous AI agents and digital employees that operate 24/7 with minimal human intervention.",
    highlights: [
      "Developed RAG chatbot with 95%+ accuracy",
      "Created AI agent managing 1000+ tasks autonomously",
      "Built local FTE handling email, invoices, social media",
      "Zero cloud costs with complete data privacy"
    ]
  },
  {
    type: "skills",
    icon: Award,
    title: "Core Competencies",
    organization: "Technical Expertise",
    period: "Continuously Evolving",
    description: "Deep expertise in cutting-edge AI frameworks and production engineering.",
    highlights: [
      "Anthropic Claude, MCP Architecture",
      "GPT-4, Ollama, Groq",
      "Next.js 15, React 19, FastAPI, Python",
      "PostgreSQL, Docker, Vector Databases"
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Experience Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Experience & Background
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Building autonomous AI systems with real-world impact
          </p>
        </motion.div>

        <div className="space-y-8">
          {experiences.map((exp, index) => {
            const Icon = exp.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-slate-900/80 to-slate-800/40 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-white/20 transition-all duration-300"
              >
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-cyan-600 rounded-xl flex items-center justify-center">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-1">{exp.title}</h3>
                        <p className="text-purple-400 font-semibold">{exp.organization}</p>
                      </div>
                      <span className="px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-lg text-cyan-400 text-sm font-semibold">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-gray-300 mb-4 leading-relaxed">{exp.description}</p>
                    <div className="grid md:grid-cols-2 gap-3">
                      {exp.highlights.map((highlight, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <span className="text-green-400 mt-1">✓</span>
                          <span className="text-gray-300">{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
