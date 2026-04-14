export default function EFTArchitecture() {
  return (
    <svg viewBox="0 0 900 700" className="w-full h-auto">
      <defs>
        <linearGradient id="greenGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#14b8a6" />
        </linearGradient>
        <linearGradient id="tealGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#14b8a6" />
          <stop offset="100%" stopColor="#06b6d4" />
        </linearGradient>
      </defs>

      {/* Title */}
      <text x="450" y="30" textAnchor="middle" fill="#fff" fontSize="24" fontWeight="bold">
        24/7 Local FTE Digital Employee Architecture
      </text>

      {/* Central Orchestrator */}
      <rect x="325" y="60" width="250" height="80" rx="12" fill="url(#greenGrad2)" opacity="0.9" />
      <text x="450" y="85" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="bold">MCP Orchestrator</text>
      <text x="450" y="105" textAnchor="middle" fill="#fff" fontSize="12">Stateful Workflow Engine</text>
      <text x="450" y="122" textAnchor="middle" fill="#fff" fontSize="12">24/7 Autonomous Operation</text>

      {/* Arrow down to agents */}
      <path d="M 450 140 L 450 180" stroke="#10b981" strokeWidth="4" markerEnd="url(#arrowG)" />
      <defs>
        <marker id="arrowG" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto">
          <polygon points="0,0 10,5 0,10" fill="#10b981" />
        </marker>
      </defs>

      {/* Multi-Agent Layer */}
      <rect x="100" y="180" width="700" height="50" rx="8" fill="#1e293b" stroke="#14b8a6" strokeWidth="2" />
      <text x="450" y="205" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="bold">Multi-Agent System</text>
      <text x="450" y="222" textAnchor="middle" fill="#94a3b8" fontSize="11">Specialized Agents with Role-Based Tasks</text>

      {/* Arrows to individual agents */}
      <path d="M 200 230 L 200 270" stroke="#06b6d4" strokeWidth="2" markerEnd="url(#arrowC)" />
      <path d="M 350 230 L 350 270" stroke="#06b6d4" strokeWidth="2" markerEnd="url(#arrowC)" />
      <path d="M 550 230 L 550 270" stroke="#06b6d4" strokeWidth="2" markerEnd="url(#arrowC)" />
      <path d="M 700 230 L 700 270" stroke="#06b6d4" strokeWidth="2" markerEnd="url(#arrowC)" />
      <defs>
        <marker id="arrowC" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto">
          <polygon points="0,0 10,5 0,10" fill="#06b6d4" />
        </marker>
      </defs>

      {/* Individual Agents */}
      <rect x="120" y="270" width="160" height="90" rx="8" fill="#1e293b" stroke="#a855f7" strokeWidth="2" />
      <text x="200" y="290" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="bold">🔍 Research Agent</text>
      <text x="200" y="308" textAnchor="middle" fill="#94a3b8" fontSize="10">Deep web research</text>
      <text x="200" y="323" textAnchor="middle" fill="#94a3b8" fontSize="10">Data gathering</text>
      <text x="200" y="338" textAnchor="middle" fill="#94a3b8" fontSize="10">Report generation</text>
      <text x="200" y="353" textAnchor="middle" fill="#94a3b8" fontSize="10">Fact verification</text>

      <rect x="300" y="270" width="160" height="90" rx="8" fill="#1e293b" stroke="#06b6d4" strokeWidth="2" />
      <text x="380" y="290" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="bold">📧 Email Agent</text>
      <text x="380" y="308" textAnchor="middle" fill="#94a3b8" fontSize="10">Email monitoring</text>
      <text x="380" y="323" textAnchor="middle" fill="#94a3b8" fontSize="10">Auto-responses</text>
      <text x="380" y="338" textAnchor="middle" fill="#94a3b8" fontSize="10">Invoice checking</text>
      <text x="380" y="353" textAnchor="middle" fill="#94a3b8" fontSize="10">Sending invoices</text>

      <rect x="480" y="270" width="160" height="90" rx="8" fill="#1e293b" stroke="#ec4899" strokeWidth="2" />
      <text x="560" y="290" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="bold">📱 Social Media Agent</text>
      <text x="560" y="308" textAnchor="middle" fill="#94a3b8" fontSize="10">LinkedIn posting</text>
      <text x="560" y="323" textAnchor="middle" fill="#94a3b8" fontSize="10">Facebook updates</text>
      <text x="560" y="338" textAnchor="middle" fill="#94a3b8" fontSize="10">Content scheduling</text>
      <text x="560" y="353" textAnchor="middle" fill="#94a3b8" fontSize="10">Engagement tracking</text>

      <rect x="660" y="270" width="160" height="90" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="2" />
      <text x="740" y="290" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="bold">✍️ Content Agent</text>
      <text x="740" y="308" textAnchor="middle" fill="#94a3b8" fontSize="10">Content creation</text>
      <text x="740" y="323" textAnchor="middle" fill="#94a3b8" fontSize="10">Weekly reports</text>
      <text x="740" y="338" textAnchor="middle" fill="#94a3b8" fontSize="10">Documentation</text>
      <text x="740" y="353" textAnchor="middle" fill="#94a3b8" fontSize="10">Summaries</text>

      {/* Arrows to tools */}
      <path d="M 200 360 L 200 400" stroke="#a855f7" strokeWidth="2" />
      <path d="M 380 360 L 380 400" stroke="#06b6d4" strokeWidth="2" />
      <path d="M 560 360 L 560 400" stroke="#ec4899" strokeWidth="2" />
      <path d="M 740 360 L 740 400" stroke="#f59e0b" strokeWidth="2" />

      {/* Tool Layer */}
      <rect x="120" y="400" width="160" height="70" rx="8" fill="#1e293b" stroke="#8b5cf6" strokeWidth="2" />
      <text x="200" y="420" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">Web Search APIs</text>
      <text x="200" y="438" textAnchor="middle" fill="#94a3b8" fontSize="10">Google, Bing</text>
      <text x="200" y="453" textAnchor="middle" fill="#94a3b8" fontSize="10">Scraping tools</text>
      <text x="200" y="465" textAnchor="middle" fill="#94a3b8" fontSize="10">Data extraction</text>

      <rect x="300" y="400" width="160" height="70" rx="8" fill="#1e293b" stroke="#8b5cf6" strokeWidth="2" />
      <text x="380" y="420" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">Email APIs</text>
      <text x="380" y="438" textAnchor="middle" fill="#94a3b8" fontSize="10">SMTP/IMAP</text>
      <text x="380" y="453" textAnchor="middle" fill="#94a3b8" fontSize="10">Gmail API</text>
      <text x="380" y="465" textAnchor="middle" fill="#94a3b8" fontSize="10">Attachment handling</text>

      <rect x="480" y="400" width="160" height="70" rx="8" fill="#1e293b" stroke="#8b5cf6" strokeWidth="2" />
      <text x="560" y="420" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">Social APIs</text>
      <text x="560" y="438" textAnchor="middle" fill="#94a3b8" fontSize="10">LinkedIn API</text>
      <text x="560" y="453" textAnchor="middle" fill="#94a3b8" fontSize="10">Facebook Graph</text>
      <text x="560" y="465" textAnchor="middle" fill="#94a3b8" fontSize="10">Post scheduling</text>

      <rect x="660" y="400" width="160" height="70" rx="8" fill="#1e293b" stroke="#8b5cf6" strokeWidth="2" />
      <text x="740" y="420" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">File System</text>
      <text x="740" y="438" textAnchor="middle" fill="#94a3b8" fontSize="10">Obsidian vault</text>
      <text x="740" y="453" textAnchor="middle" fill="#94a3b8" fontSize="10">Document storage</text>
      <text x="740" y="465" textAnchor="middle" fill="#94a3b8" fontSize="10">Report generation</text>

      {/* Converge to storage */}
      <path d="M 200 470 L 200 510 L 450 510" stroke="#8b5cf6" strokeWidth="2" />
      <path d="M 380 470 L 380 510 L 450 510" stroke="#8b5cf6" strokeWidth="2" />
      <path d="M 560 470 L 560 510 L 450 510" stroke="#8b5cf6" strokeWidth="2" />
      <path d="M 740 470 L 740 510 L 450 510" stroke="#8b5cf6" strokeWidth="2" />
      <path d="M 450 510 L 450 540" stroke="#10b981" strokeWidth="3" markerEnd="url(#arrowG)" />

      {/* Storage Layer */}
      <rect x="325" y="540" width="250" height="70" rx="10" fill="#1e293b" stroke="#10b981" strokeWidth="3" />
      <text x="450" y="560" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="bold">Persistent Memory (SQLite)</text>
      <text x="450" y="578" textAnchor="middle" fill="#94a3b8" fontSize="11">Long-term task history</text>
      <text x="450" y="593" textAnchor="middle" fill="#94a3b8" fontSize="11">Agent state & context</text>
      <text x="450" y="605" textAnchor="middle" fill="#94a3b8" fontSize="11">Knowledge base</text>

      {/* Side: Local LLM */}
      <rect x="30" y="60" width="220" height="100" rx="10" fill="url(#tealGrad)" opacity="0.9" />
      <text x="140" y="85" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="bold">Local LLM Engine</text>
      <text x="140" y="105" textAnchor="middle" fill="#fff" fontSize="12">Ollama / Groq Local</text>
      <text x="140" y="122" textAnchor="middle" fill="#fff" fontSize="11">Zero Cloud Cost</text>
      <text x="140" y="137" textAnchor="middle" fill="#fff" fontSize="11">Complete Privacy</text>
      <text x="140" y="152" textAnchor="middle" fill="#fff" fontSize="11">24/7 Availability</text>

      {/* Connection to orchestrator */}
      <path d="M 250 110 L 325 100" stroke="#14b8a6" strokeWidth="3" strokeDasharray="5,5" />

      {/* Side: Dashboard */}
      <rect x="650" y="60" width="220" height="100" rx="10" fill="#1e293b" stroke="#3b82f6" strokeWidth="2" strokeDasharray="5,5" />
      <text x="760" y="85" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="bold">Flask Dashboard</text>
      <text x="760" y="105" textAnchor="middle" fill="#94a3b8" fontSize="11">Real-time monitoring</text>
      <text x="760" y="120" textAnchor="middle" fill="#94a3b8" fontSize="11">Agent status</text>
      <text x="760" y="135" textAnchor="middle" fill="#94a3b8" fontSize="11">Task queue</text>
      <text x="760" y="150" textAnchor="middle" fill="#94a3b8" fontSize="11">Performance metrics</text>

      {/* Connection to orchestrator */}
      <path d="M 650 110 L 575 100" stroke="#3b82f6" strokeWidth="2" strokeDasharray="5,5" />

      {/* Docker Container */}
      <rect x="250" y="630" width="400" height="50" rx="8" fill="#1e293b" stroke="#06b6d4" strokeWidth="3" strokeDasharray="8,4" />
      <text x="450" y="650" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="bold">🐳 Docker Container</text>
      <text x="450" y="668" textAnchor="middle" fill="#94a3b8" fontSize="11">One-command deployment • Portable • Isolated</text>

      {/* Arrow from storage to docker */}
      <path d="M 450 610 L 450 630" stroke="#06b6d4" strokeWidth="2" strokeDasharray="5,5" />
    </svg>
  );
}
