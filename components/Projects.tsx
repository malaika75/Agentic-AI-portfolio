"use client";

import { motion } from "framer-motion";
import { ExternalLink, Globe as GitHubIcon, Play, Calendar, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  status: string;
  statusColor: string;
  completion: string;
  techStack: string[];
  features: string[];
  agenticFeatures: string[];
  github?: string;
  demo?: string;
  video?: string;
  videoEmbed?: string;
  gradient: string;
  icon: string;
  testimonial: {
    text: string;
    author: string;
    role: string;
  };
}

const projects: Project[] = [
  {
    id: "eft-digital-employee",
    title: "24/7 Local FTE Digital Employee",
    tagline: "Fully Autonomous Local AI Employee",
    description: "Built a fully functional autonomous AI assistant that manages business tasks 24/7. Key features include automated email handling, Odoo invoice creation & posting, social media posting (Facebook & LinkedIn), real-time dashboard, and human-in-the-loop approval system. Powered by Claude Code, custom MCP architecture, and Obsidian Vault.",
    status: "",
    statusColor: "bg-green-500",
    completion: "65%",
    techStack: ["Python", "Claude Code", "MCP Architecture", "Ollama/Groq Local", "Docker", "SQLite", "Obsidian Vault", "Flask", "Email APIs", "Social Media APIs", "Odoo"],
    features: [
      "24/7 autonomous operation on local hardware",
      "Automated email handling and processing",
      "Odoo invoice creation and posting",
      "Social media posting (LinkedIn, Facebook)",
      "Real-time Flask dashboard for monitoring",
      "Human-in-the-loop approval system",
      "Obsidian vault integration for knowledge management",
      "Custom MCP architecture",
      "Persistent memory across sessions",
      "Zero cloud costs, complete privacy"
    ],
    agenticFeatures: [
      "Multi-Agent: Email, invoice, content, social media agents",
      "Custom MCP: Model Context Protocol architecture",
      "Memory: Long-term SQLite storage with Obsidian",
      "Tool Calling: Email, Odoo, social media APIs",
      "Planning: Task scheduling and prioritization",
      "Execution: Autonomous 24/7 operation with human approval"
    ],
    github: "https://github.com/malaika75/AI-Employee",
    video: "https://www.youtube.com/embed/ub46901cvD4?si=thIxPGU8UEgwyGWW",
    videoEmbed: '<iframe width="560" height="315" src="https://www.youtube.com/embed/ub46901cvD4?si=thIxPGU8UEgwyGWW" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>',
    gradient: "from-green-600 to-teal-600",
    icon: "🚀",
    testimonial: {
      text: "This Digital Employee is a game-changer. It handles my entire business workflow—from checking invoices to posting on social media—completely autonomously. The fact that it runs locally means no subscription fees and my data stays private. It's like having a full-time assistant that never sleeps.",
      author: "Malaika Zahid",
      role: "Creator & Agentic AI Developer"
    }
  },
  {
    id: "voice-ai-assistant",
    title: "Voice AI Assistant",
    tagline: "Conversational AI with Voice Interface",
    description: "Advanced voice-enabled AI assistant with natural language processing, real-time speech recognition, and intelligent response generation. Designed for hands-free interaction and accessibility.",
    status: "In Active Development",
    statusColor: "bg-purple-500",
    completion: "60%",
    techStack: ["Python", "Speech Recognition", "TTS", "Anthropic Claude", "FastAPI", "WebSockets", "React"],
    features: [
      "Real-time speech-to-text conversion",
      "Natural language understanding",
      "Context-aware responses",
      "Text-to-speech output",
      "Multi-turn conversations",
      "Low-latency processing"
    ],
    agenticFeatures: [
      "Speech Processing: Real-time audio transcription",
      "NLU: Intent recognition and entity extraction",
      "Memory: Conversation context retention",
      "Generation: Natural response synthesis",
      "Voice: Human-like speech output"
    ],
    github: "https://github.com/malaika75/voice-agent",
    video: "https://www.youtube.com/embed/-vj64OkQfLg?si=35sUQwAZKjDH64Zh",
    videoEmbed: '<iframe width="560" height="315" src="https://www.youtube.com/embed/-vj64OkQfLg?si=35sUQwAZKjDH64Zh" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>',
    gradient: "from-purple-600 to-indigo-600",
    icon: "🎤",
    testimonial: {
      text: "The Voice AI Assistant makes AI interaction truly natural. No typing, no clicking—just speak and get intelligent responses. The low latency and context awareness make it feel like talking to a real person.",
      author: "Malaika Zahid",
      role: "Creator & AI Developer"
    }
  },
  {
    id: "todo-ai-agent",
    title: "Spec-Driven AI Todo Mastery App with Natural Language Agent",
    tagline: "Natural Language Task Management with AI Agent",
    description: "Full-stack Todo application with complete authentication and an autonomous AI chatbot agent that manages tasks through natural language. The agent creates, prioritizes, schedules, updates, and deletes tasks using direct database tool calling.",
    status: "",
    statusColor: "bg-cyan-500",
    completion: "70%",
    techStack: ["Next.js 15", "React 19", "FastAPI", "Python", "PostgreSQL (Neon)", "Docker", "JWT Auth", "Anthropic Claude", "Tailwind CSS"],
    features: [
      "Complete user authentication (register, login, logout)",
      "Natural language task creation and management",
      "AI-powered task prioritization and scheduling",
      "Real-time task updates with smooth transitions",
      "Filter and search capabilities",
      "Secure JWT-based API endpoints",
      "Responsive modern UI",
      "Direct database tool calling by AI agent"
    ],
    agenticFeatures: [
      "Tool Calling: Direct database operations (CRUD)",
      "Planning: Task prioritization and scheduling logic",
      "Memory: User preference learning",
      "Execution: Autonomous task management",
      "Natural Language Understanding: Intent parsing"
    ],
    github: "https://github.com/malaika75/todo-app-phase02",
    video: "https://www.youtube.com/embed/iWU6z5F5aKc?si=rNjWGV70hYKnNscZ",
    videoEmbed: '<iframe width="560" height="315" src="https://www.youtube.com/embed/iWU6z5F5aKc?si=rNjWGV70hYKnNscZ" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>',
    gradient: "from-cyan-600 to-blue-600",
    icon: "✅",
    testimonial: {
      text: "The AI agent completely changes task management. Instead of clicking through forms, I just say 'Schedule team meeting for tomorrow at 3pm' and it's done. The agent understands context, priorities, and even suggests optimal scheduling based on my patterns.",
      author: "Malaika Zahid",
      role: "Creator & Full-Stack Developer"
    }
  },
  {
    id: "voice-ai-rag",
    title: "Humanoid Robotics Interactive Book with Advanced RAG Chatbot",
    tagline: "Intelligent Knowledge Assistant with Voice AI",
    description: "Complete digital book on Humanoid Robotics with a powerful RAG chatbot. Users can ask complex robotics questions and receive accurate, cited, context-aware answers with conversation memory and follow-up capabilities.",
    status: "In Active Development",
    statusColor: "bg-yellow-500",
    completion: "75%",
    techStack: ["Anthropic Claude Code", "Vector Embeddings", "Docusaurus", "Python", "RAG Pipeline", "Voice AI"],
    features: [
      "Advanced RAG pipeline with citation tracking",
      "Voice AI integration for natural interaction",
      "Conversation memory for context-aware responses",
      "Beautiful Docusaurus UI for book content",
      "Real-time answer generation with sources",
      "Follow-up question handling"
    ],
    agenticFeatures: [
      "Retrieval: Semantic search across robotics knowledge base",
      "Generation: Context-aware answer synthesis",
      "Citation: Automatic source attribution",
      "Memory: Persistent conversation context",
      "Planning: Multi-turn dialogue management"
    ],
    github: "https://github.com/malaika75/hackathon-book",
    video: "https://www.youtube.com/embed/1QWWRrvhKxg?si=OH8pYf4gORMbCiH7",
    videoEmbed: '<iframe width="560" height="315" src="https://www.youtube.com/embed/1QWWRrvhKxg?si=OH8pYf4gORMbCiH7" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>',
    gradient: "from-purple-600 to-pink-600",
    icon: "🤖",
    testimonial: {
      text: "This RAG chatbot transforms how students learn robotics. Instead of searching through hundreds of pages, they get instant, accurate answers with exact citations. The voice AI makes it feel like having a robotics expert available 24/7.",
      author: "Malaika Zahid",
      role: "Creator & AI Developer"
    }
  }
];

export default function Projects() {
  const [expandedProjects, setExpandedProjects] = useState<Set<string>>(new Set());
  const [expandedTechStacks, setExpandedTechStacks] = useState<Set<string>>(new Set());

  const toggleProject = (projectId: string) => {
    setExpandedProjects(prev => {
      const newSet = new Set(prev);
      if (newSet.has(projectId)) {
        newSet.delete(projectId);
      } else {
        newSet.add(projectId);
      }
      return newSet;
    });
  };

  const toggleTechStack = (projectId: string) => {
    setExpandedTechStacks(prev => {
      const newSet = new Set(prev);
      if (newSet.has(projectId)) {
        newSet.delete(projectId);
      } else {
        newSet.add(projectId);
      }
      return newSet;
    });
  };

  return (
    <section id="projects" className="py-16 sm:py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Featured Projects
          </h2>
          <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto mb-4 sm:mb-6"></div>
          <p className="text-base sm:text-xl text-gray-400 max-w-2xl sm:max-w-3xl mx-auto">
            Production-grade autonomous AI systems solving real-world problems
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-start">
          {projects.map((project, index) => {
            const isExpanded = expandedProjects.has(project.id);

            return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-slate-900/90 to-slate-800/50 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:border-purple-500/30 hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-300"
            >
              {/* Video Frame - Always Visible */}
              {project.video && (
                <div className="relative aspect-video bg-slate-900/50 border-b border-white/10">
                  {project.videoEmbed ? (
                    <div dangerouslySetInnerHTML={{ __html: project.videoEmbed }} className="w-full h-full [&_iframe]:w-full [&_iframe]:h-full" />
                  ) : (
                    <iframe
                      src={project.video}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      title={`${project.title} Demo`}
                    ></iframe>
                  )}
                  {project.id === "voice-ai-rag" && (
                    <div className="absolute top-4 right-4 flex gap-2">
                      <span className={`px-3 py-1 ${project.statusColor} text-white text-xs font-bold rounded-full backdrop-blur-sm`}>
                        {project.status}
                      </span>
                      <span className="px-3 py-1 bg-white/90 text-slate-900 text-xs font-bold rounded-full backdrop-blur-sm">
                        {project.completion}
                      </span>
                    </div>
                  )}
                </div>
              )}

              {/* Project Content */}
              <div className="p-4 sm:p-6">
                {/* Header */}
                <div className="flex items-start gap-2 sm:gap-3 mb-3 sm:mb-4">
                  <span className="text-2xl sm:text-4xl">{project.icon}</span>
                  <div className="flex-1">
                    <h3 className="text-lg sm:text-xl font-bold text-white mb-1 leading-tight line-clamp-2">
                      {project.title}
                    </h3>
                    <p className="text-purple-400 text-xs sm:text-sm font-semibold line-clamp-2">{project.tagline}</p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-300 text-xs sm:text-sm mb-3 sm:mb-4 leading-relaxed line-clamp-2 sm:line-clamp-3">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {expandedTechStacks.has(project.id) ? (
                      project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 bg-white/5 backdrop-blur-sm rounded text-xs text-gray-400 border border-white/10"
                        >
                          {tech}
                        </span>
                      ))
                    ) : (
                      <>
                        {project.techStack.slice(0, 6).map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-1 bg-white/5 backdrop-blur-sm rounded text-xs text-gray-400 border border-white/10"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.techStack.length > 6 && (
                          <span
                            className="px-2 py-1 text-xs text-cyan-400 font-semibold cursor-pointer hover:text-cyan-300 transition-colors"
                            onClick={() => toggleTechStack(project.id)}
                          >
                            +{project.techStack.length - 6} more
                          </span>
                        )}
                      </>
                    )}
                  </div>
                </div>

                {/* Expandable Content */}
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-white/10 pt-4 mt-4">
                      {/* Agentic Features */}
                      {project.agenticFeatures && project.agenticFeatures.length > 0 && (
                        <div className="mb-4">
                          <h4 className="text-sm font-bold text-purple-400 mb-2 flex items-center gap-2">
                            <span>🧠</span> Agentic AI Capabilities
                          </h4>
                          <div className="space-y-1">
                            {project.agenticFeatures.map((feature, i) => (
                              <div key={i} className="flex items-start gap-2 text-xs text-gray-300">
                                <span className="text-cyan-400 mt-0.5">▸</span>
                                <span>{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Key Features */}
                      {project.features && project.features.length > 0 && (
                        <div className="mb-4">
                          <h4 className="text-sm font-bold text-cyan-400 mb-2">Key Features</h4>
                          <div className="space-y-1">
                            {project.features.map((feature, i) => (
                              <div key={i} className="flex items-start gap-2 text-xs text-gray-300">
                                <span className="text-green-400 mt-0.5">✓</span>
                                <span>{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 bg-white/5 hover:bg-white/10 text-white text-xs sm:text-sm font-semibold rounded-lg border border-white/20 hover:border-purple-500/50 transition-all duration-300"
                    >
                      <GitHubIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      Code
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 bg-gradient-to-r ${project.gradient} text-white text-xs sm:text-sm font-semibold rounded-lg hover:shadow-lg transition-all duration-300`}
                    >
                      <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      Live Demo
                    </a>
                  )}
                </div>

                {/* See More Toggle - Only show if there's content to expand */}
                {((project.agenticFeatures && project.agenticFeatures.length > 0) ||
                  (project.features && project.features.length > 0)) && (
                  <button
                    onClick={() => toggleProject(project.id)}
                    className="w-full flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white text-xs sm:text-sm font-semibold rounded-lg border border-white/10 hover:border-purple-500/30 transition-all duration-300"
                  >
                    {isExpanded ? (
                      <>
                        <ChevronUp className="w-4 h-4" />
                        Show Less
                      </>
                    ) : (
                      <>
                        <ChevronDown className="w-4 h-4" />
                        View Details
                      </>
                    )}
                  </button>
                )}
              </div>
            </motion.div>
          )})}
        </div>
      </div>
    </section>
  );
}
