export default function RAGArchitecture() {
  return (
    <svg viewBox="0 0 800 600" className="w-full h-auto">
      <defs>
        <linearGradient id="purpleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#ec4899" />
        </linearGradient>
        <linearGradient id="cyanGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#06b6d4" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
      </defs>

      {/* Title */}
      <text x="400" y="30" textAnchor="middle" fill="#fff" fontSize="24" fontWeight="bold">
        RAG Chatbot Architecture
      </text>

      {/* User Input */}
      <rect x="320" y="60" width="160" height="60" rx="10" fill="url(#purpleGrad)" opacity="0.8" />
      <text x="400" y="85" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="bold">User Question</text>
      <text x="400" y="105" textAnchor="middle" fill="#fff" fontSize="12">"How do humanoid</text>
      <text x="400" y="120" textAnchor="middle" fill="#fff" fontSize="12">robots balance?"</text>

      {/* Arrow down */}
      <path d="M 400 120 L 400 160" stroke="#a855f7" strokeWidth="3" fill="none" markerEnd="url(#arrowPurple)" />
      <defs>
        <marker id="arrowPurple" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto">
          <polygon points="0,0 10,5 0,10" fill="#a855f7" />
        </marker>
      </defs>

      {/* Query Processing */}
      <rect x="320" y="160" width="160" height="50" rx="10" fill="#1e293b" stroke="#a855f7" strokeWidth="2" />
      <text x="400" y="180" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="bold">Query Processing</text>
      <text x="400" y="198" textAnchor="middle" fill="#94a3b8" fontSize="11">Embedding Generation</text>

      {/* Arrow down split */}
      <path d="M 400 210 L 400 240" stroke="#06b6d4" strokeWidth="3" fill="none" />
      <path d="M 400 240 L 200 240 L 200 270" stroke="#06b6d4" strokeWidth="3" fill="none" markerEnd="url(#arrowCyan)" />
      <path d="M 400 240 L 600 240 L 600 270" stroke="#06b6d4" strokeWidth="3" fill="none" markerEnd="url(#arrowCyan)" />
      <defs>
        <marker id="arrowCyan" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto">
          <polygon points="0,0 10,5 0,10" fill="#06b6d4" />
        </marker>
      </defs>

      {/* Vector Database */}
      <rect x="120" y="270" width="160" height="60" rx="10" fill="#1e293b" stroke="#06b6d4" strokeWidth="2" />
      <text x="200" y="290" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="bold">Vector Database</text>
      <text x="200" y="308" textAnchor="middle" fill="#94a3b8" fontSize="11">Semantic Search</text>
      <text x="200" y="323" textAnchor="middle" fill="#94a3b8" fontSize="11">Robotics Knowledge</text>

      {/* Knowledge Base */}
      <rect x="520" y="270" width="160" height="60" rx="10" fill="#1e293b" stroke="#06b6d4" strokeWidth="2" />
      <text x="600" y="290" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="bold">Knowledge Base</text>
      <text x="600" y="308" textAnchor="middle" fill="#94a3b8" fontSize="11">Docusaurus Content</text>
      <text x="600" y="323" textAnchor="middle" fill="#94a3b8" fontSize="11">Book Chapters</text>

      {/* Arrows converge */}
      <path d="M 200 330 L 200 360 L 400 360" stroke="#06b6d4" strokeWidth="3" fill="none" />
      <path d="M 600 330 L 600 360 L 400 360" stroke="#06b6d4" strokeWidth="3" fill="none" />
      <path d="M 400 360 L 400 390" stroke="#06b6d4" strokeWidth="3" fill="none" markerEnd="url(#arrowCyan)" />

      {/* Context Retrieval */}
      <rect x="320" y="390" width="160" height="50" rx="10" fill="#1e293b" stroke="#10b981" strokeWidth="2" />
      <text x="400" y="410" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="bold">Context Retrieval</text>
      <text x="400" y="428" textAnchor="middle" fill="#94a3b8" fontSize="11">Top-K Results + Citations</text>

      {/* Arrow down */}
      <path d="M 400 440 L 400 470" stroke="#10b981" strokeWidth="3" fill="none" markerEnd="url(#arrowGreen)" />
      <defs>
        <marker id="arrowGreen" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto">
          <polygon points="0,0 10,5 0,10" fill="#10b981" />
        </marker>
      </defs>

      {/* LLM Generation */}
      <rect x="280" y="470" width="240" height="60" rx="10" fill="url(#cyanGrad)" opacity="0.8" />
      <text x="400" y="490" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="bold">Claude API (LLM)</text>
      <text x="400" y="508" textAnchor="middle" fill="#fff" fontSize="12">Context-Aware Generation</text>
      <text x="400" y="523" textAnchor="middle" fill="#fff" fontSize="12">+ Citation Attribution</text>

      {/* Arrow down */}
      <path d="M 400 530 L 400 560" stroke="#a855f7" strokeWidth="3" fill="none" markerEnd="url(#arrowPurple)" />

      {/* Response Output */}
      <rect x="280" y="560" width="240" height="60" rx="10" fill="#1e293b" stroke="#a855f7" strokeWidth="2" />
      <text x="400" y="580" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="bold">Generated Response</text>
      <text x="400" y="598" textAnchor="middle" fill="#94a3b8" fontSize="11">Answer + Sources + Memory</text>

      {/* Side: Memory System */}
      <rect x="50" y="470" width="180" height="80" rx="10" fill="#1e293b" stroke="#f59e0b" strokeWidth="2" strokeDasharray="5,5" />
      <text x="140" y="490" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="bold">Conversation Memory</text>
      <text x="140" y="508" textAnchor="middle" fill="#94a3b8" fontSize="10">Previous Questions</text>
      <text x="140" y="523" textAnchor="middle" fill="#94a3b8" fontSize="10">Context Tracking</text>
      <text x="140" y="538" textAnchor="middle" fill="#94a3b8" fontSize="10">Follow-up Handling</text>

      {/* Connection to LLM */}
      <path d="M 230 510 L 280 500" stroke="#f59e0b" strokeWidth="2" strokeDasharray="5,5" />

      {/* Side: Voice AI */}
      <rect x="570" y="470" width="180" height="80" rx="10" fill="#1e293b" stroke="#ec4899" strokeWidth="2" strokeDasharray="5,5" />
      <text x="660" y="490" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="bold">Voice AI Integration</text>
      <text x="660" y="508" textAnchor="middle" fill="#94a3b8" fontSize="10">Speech-to-Text</text>
      <text x="660" y="523" textAnchor="middle" fill="#94a3b8" fontSize="10">Text-to-Speech</text>
      <text x="660" y="538" textAnchor="middle" fill="#94a3b8" fontSize="10">Natural Interaction</text>

      {/* Connection to LLM */}
      <path d="M 570 510 L 520 500" stroke="#ec4899" strokeWidth="2" strokeDasharray="5,5" />
    </svg>
  );
}
