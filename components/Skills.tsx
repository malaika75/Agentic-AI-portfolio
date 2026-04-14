"use client";

import { motion } from "framer-motion";
import {
  Brain,
  Database,
  Cpu,
  Network,
  Boxes,
  Workflow,
  MessageSquare,
  GitBranch,
  Container,
  Code2
} from "lucide-react";

const skills = [
  {
    category: "Agentic AI Frameworks",
    icon: Brain,
    color: "purple",
    items: ["Anthropic Claude", "MCP Architecture", "Ollama", "Local LLMs"]
  },
  {
    category: "AI/ML Technologies",
    icon: Cpu,
    color: "cyan",
    items: ["GPT-4", "Vector Embeddings", "RAG Pipelines", "Tool Calling", "Function Execution"]
  },
  {
    category: "Backend & APIs",
    icon: Code2,
    color: "pink",
    items: ["Python", "FastAPI", "Node.js", "REST APIs", "WebSockets"]
  },
  {
    category: "Frontend Development",
    icon: Boxes,
    color: "yellow",
    items: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "Framer Motion"]
  },
  {
    category: "Databases & Storage",
    icon: Database,
    color: "green",
    items: ["PostgreSQL", "Neon", "SQLite", "Chroma", "Vector DBs"]
  },
  {
    category: "DevOps & Tools",
    icon: Container,
    color: "blue",
    items: ["Docker", "Git", "GitHub Actions", "Vercel", "Linux"]
  },
  {
    category: "Agent Capabilities",
    icon: Workflow,
    color: "indigo",
    items: ["Tool Calling", "Memory Systems", "Multi-Agent Orchestration", "Autonomous Planning"]
  },
  {
    category: "Specialized Skills",
    icon: Network,
    color: "rose",
    items: ["Docusaurus", "Obsidian", "Flask", "JWT Auth", "Email Automation"]
  }
];

const colorMap: Record<string, { bg: string; border: string; icon: string; text: string }> = {
  purple: { bg: "from-purple-900/40 to-purple-800/20", border: "border-purple-500/20 hover:border-purple-500/40", icon: "text-purple-400", text: "text-purple-300" },
  cyan: { bg: "from-cyan-900/40 to-cyan-800/20", border: "border-cyan-500/20 hover:border-cyan-500/40", icon: "text-cyan-400", text: "text-cyan-300" },
  pink: { bg: "from-pink-900/40 to-pink-800/20", border: "border-pink-500/20 hover:border-pink-500/40", icon: "text-pink-400", text: "text-pink-300" },
  yellow: { bg: "from-yellow-900/40 to-yellow-800/20", border: "border-yellow-500/20 hover:border-yellow-500/40", icon: "text-yellow-400", text: "text-yellow-300" },
  green: { bg: "from-green-900/40 to-green-800/20", border: "border-green-500/20 hover:border-green-500/40", icon: "text-green-400", text: "text-green-300" },
  blue: { bg: "from-blue-900/40 to-blue-800/20", border: "border-blue-500/20 hover:border-blue-500/40", icon: "text-blue-400", text: "text-blue-300" },
  indigo: { bg: "from-indigo-900/40 to-indigo-800/20", border: "border-indigo-500/20 hover:border-indigo-500/40", icon: "text-indigo-400", text: "text-indigo-300" },
  rose: { bg: "from-rose-900/40 to-rose-800/20", border: "border-rose-500/20 hover:border-rose-500/40", icon: "text-rose-400", text: "text-rose-300" }
};

export default function Skills() {
  return (
    <section id="skills" className="py-16 sm:py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Tech Stack & Skills
          </h2>
          <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto mb-4 sm:mb-6"></div>
          <p className="text-base sm:text-xl text-gray-400 max-w-2xl sm:max-w-3xl mx-auto">
            Building production-grade autonomous AI systems with cutting-edge technologies
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            const colors = colorMap[skill.color];

            return (
              <motion.div
                key={skill.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`bg-gradient-to-br ${colors.bg} backdrop-blur-sm border ${colors.border} rounded-xl sm:rounded-2xl p-4 sm:p-6 transition-all duration-300 hover:scale-[1.02]`}
              >
                <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                  <Icon className={`w-6 h-6 sm:w-8 sm:h-8 ${colors.icon}`} />
                  <h3 className={`text-base sm:text-lg font-bold ${colors.text}`}>
                    {skill.category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {skill.items.map((item) => (
                    <span
                      key={item}
                      className="px-2 sm:px-3 py-0.5 sm:py-1 bg-white/5 backdrop-blur-sm rounded-full text-xs sm:text-sm text-gray-300 border border-white/10"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
