"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";

interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  gradient: string;
}

const blogPosts: BlogPost[] = [
  {
    slug: "building-autonomous-ai-agents-2026",
    title: "Building Autonomous AI Agents in 2026: A Complete Guide",
    excerpt: "Deep dive into creating production-grade autonomous agents using Anthropic Claude, MCP Architecture, and modern AI frameworks. Learn how to build agents that think, plan, and execute independently.",
    date: "April 8, 2026",
    readTime: "12 min read",
    category: "Agentic AI",
    gradient: "from-purple-600 to-pink-600"
  },
  {
    slug: "rag-systems-beyond-basics",
    title: "RAG Systems Beyond the Basics: Advanced Retrieval Techniques",
    excerpt: "Moving past simple vector search to build intelligent RAG systems with citation tracking, conversation memory, and context-aware generation. Real-world implementation patterns.",
    date: "April 5, 2026",
    readTime: "10 min read",
    category: "RAG & Retrieval",
    gradient: "from-cyan-600 to-blue-600"
  },
  {
    slug: "multi-agent-orchestration-langgraph",
    title: "Multi-Agent Orchestration with MCP: Patterns & Best Practices",
    excerpt: "How to coordinate multiple specialized agents working together. Explore stateful workflows, agent communication, and building robust multi-agent systems.",
    date: "April 2, 2026",
    readTime: "15 min read",
    category: "Multi-Agent Systems",
    gradient: "from-green-600 to-teal-600"
  },
  {
    slug: "tool-calling-function-execution",
    title: "Mastering Tool Calling: From Theory to Production",
    excerpt: "Complete guide to implementing tool calling in AI agents. Database operations, API integrations, and building reliable function execution systems.",
    date: "March 30, 2026",
    readTime: "11 min read",
    category: "Tool Calling",
    gradient: "from-yellow-600 to-orange-600"
  },
  {
    slug: "local-llms-privacy-performance",
    title: "Local LLMs: Balancing Privacy, Performance, and Cost",
    excerpt: "Running production AI systems locally with Ollama and Groq. Zero cloud costs, complete data privacy, and 24/7 availability without subscriptions.",
    date: "March 27, 2026",
    readTime: "9 min read",
    category: "Local AI",
    gradient: "from-indigo-600 to-purple-600"
  },
  {
    slug: "digital-employees-future-work",
    title: "Digital Employees: The Future of Autonomous Work",
    excerpt: "Building AI systems that operate as full-time employees. Task automation, decision-making, and creating truly autonomous digital workers.",
    date: "March 24, 2026",
    readTime: "13 min read",
    category: "Future of AI",
    gradient: "from-rose-600 to-pink-600"
  }
];

export default function Blog() {
  return (
    <section id="blog" className="py-16 sm:py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Agentic AI Writings
          </h2>
          <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto mb-4 sm:mb-6"></div>
          <p className="text-base sm:text-xl text-gray-400 max-w-2xl sm:max-w-3xl mx-auto">
            Deep technical insights on building autonomous AI systems
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-slate-800/80 to-slate-900/40 backdrop-blur-sm border border-white/10 rounded-xl sm:rounded-2xl overflow-hidden hover:border-white/20 transition-all duration-300 group"
            >
              {/* Category Badge */}
              <div className={`bg-gradient-to-r ${post.gradient} p-4 sm:p-6`}>
                <span className="px-2.5 sm:px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold rounded-full">
                  {post.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-4 sm:p-6">
                <h3 className="text-base sm:text-xl font-bold text-white mb-2 sm:mb-3 group-hover:text-purple-400 transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-400 text-xs sm:text-sm mb-3 sm:mb-4 leading-relaxed line-clamp-2 sm:line-clamp-3">
                  {post.excerpt}
                </p>

                {/* Meta */}
                <div className="flex items-center gap-2 sm:gap-4 text-xs sm:text-sm text-gray-500 mb-3 sm:mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                {/* Read More Link */}
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 sm:gap-2 text-purple-400 hover:text-cyan-400 transition-colors font-semibold text-sm"
                >
                  Read Article
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
