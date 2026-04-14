"use client";

import { motion } from "framer-motion";
import { Brain, Code2, Sparkles, Zap } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-lg text-gray-300 leading-relaxed">
              I'm an <span className="text-purple-400 font-semibold">Agentic AI Developer</span> from Karachi, Pakistan,
              specializing in building autonomous AI agents that don't just respond—they think, plan, and execute complex tasks independently.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              My work focuses on creating <span className="text-cyan-400 font-semibold">Digital Employees</span> that operate 24/7,
              handling everything from deep research and task automation to content creation and business workflows—all with persistent memory and multi-agent orchestration.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              I combine cutting-edge technologies like <span className="text-purple-400">Anthropic Claude</span>, <span className="text-cyan-400">MCP Architecture</span>,
              and <span className="text-pink-400">Local LLMs</span> with production-grade engineering to build AI systems that deliver real business value.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              Currently seeking remote opportunities where I can build the next generation of autonomous AI systems for global teams.
            </p>
          </motion.div>

          {/* Right side - Stats/Features */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6"
          >
            <div className="bg-gradient-to-br from-purple-900/40 to-purple-800/20 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6 hover:border-purple-500/40 transition-all duration-300">
              <Brain className="w-10 h-10 text-purple-400 mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">Multi-Agent</h3>
              <p className="text-gray-400 text-sm">Orchestration & Coordination</p>
            </div>

            <div className="bg-gradient-to-br from-cyan-900/40 to-cyan-800/20 backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-6 hover:border-cyan-500/40 transition-all duration-300">
              <Zap className="w-10 h-10 text-cyan-400 mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">RAG Systems</h3>
              <p className="text-gray-400 text-sm">Advanced Retrieval & Generation</p>
            </div>

            <div className="bg-gradient-to-br from-pink-900/40 to-pink-800/20 backdrop-blur-sm border border-pink-500/20 rounded-2xl p-6 hover:border-pink-500/40 transition-all duration-300">
              <Code2 className="w-10 h-10 text-pink-400 mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">Tool Calling</h3>
              <p className="text-gray-400 text-sm">Function Execution & APIs</p>
            </div>

            <div className="bg-gradient-to-br from-yellow-900/40 to-yellow-800/20 backdrop-blur-sm border border-yellow-500/20 rounded-2xl p-6 hover:border-yellow-500/40 transition-all duration-300">
              <Sparkles className="w-10 h-10 text-yellow-400 mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">Autonomous</h3>
              <p className="text-gray-400 text-sm">Self-Planning & Execution</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
