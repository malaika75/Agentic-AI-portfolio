"use client";

import { motion } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="mb-6">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-2">
              Malaika Zahid
            </h3>
            <p className="text-gray-400">Agentic AI Developer</p>
          </div>

          <div className="flex justify-center gap-6 mb-8">
            <a
              href="https://github.com/malaika75"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-purple-400 transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/malaika-zahid-developer"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-cyan-400 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="mailto:malaika57680@gmail.com"
              className="text-gray-400 hover:text-pink-400 transition-colors"
            >
              Email
            </a>
          </div>

          <div className="border-t border-white/10 pt-8">
            <p className="text-gray-500 text-sm">
              © {currentYear} Malaika Zahid. Building Autonomous AI Agents from Karachi to the World.
            </p>
            <p className="text-gray-600 text-xs mt-2">
              Built with Next.js 15, React 19, Tailwind CSS & Framer Motion
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
