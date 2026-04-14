export default function TodoAgentArchitecture() {
  return (
    <svg viewBox="0 0 800 600" className="w-full h-auto">
      <defs>
        <linearGradient id="cyanGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#06b6d4" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
        <linearGradient id="greenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#06b6d4" />
        </linearGradient>
      </defs>

      {/* Title */}
      <text x="400" y="30" textAnchor="middle" fill="#fff" fontSize="24" fontWeight="bold">
        AI Todo Agent Architecture
      </text>

      {/* User Input */}
      <rect x="300" y="60" width="200" height="60" rx="10" fill="url(#cyanGrad2)" opacity="0.8" />
      <text x="400" y="80" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="bold">Natural Language Input</text>
      <text x="400" y="100" textAnchor="middle" fill="#fff" fontSize="12">"Schedule team meeting</text>
      <text x="400" y="115" textAnchor="middle" fill="#fff" fontSize="12">tomorrow at 3pm"</text>

      {/* Arrow */}
      <path d="M 400 120 L 400 160" stroke="#06b6d4" strokeWidth="3" markerEnd="url(#arrow1)" />
      <defs>
        <marker id="arrow1" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto">
          <polygon points="0,0 10,5 0,10" fill="#06b6d4" />
        </marker>
      </defs>

      {/* AI Agent Core */}
      <rect x="250" y="160" width="300" height="80" rx="10" fill="url(#greenGrad)" opacity="0.9" />
      <text x="400" y="185" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="bold">AI Agent (Anthropic Claude)</text>
      <text x="400" y="205" textAnchor="middle" fill="#fff" fontSize="12">Intent Recognition</text>
      <text x="400" y="222" textAnchor="middle" fill="#fff" fontSize="12">Task Planning & Prioritization</text>

      {/* Arrow down */}
      <path d="M 400 240 L 400 280" stroke="#10b981" strokeWidth="3" markerEnd="url(#arrow2)" />
      <defs>
        <marker id="arrow2" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto">
          <polygon points="0,0 10,5 0,10" fill="#10b981" />
        </marker>
      </defs>

      {/* Tool Calling Layer */}
      <rect x="200" y="280" width="400" height="60" rx="10" fill="#1e293b" stroke="#f59e0b" strokeWidth="2" />
      <text x="400" y="300" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="bold">Tool Calling Layer</text>
      <text x="400" y="320" textAnchor="middle" fill="#94a3b8" fontSize="11">Direct Database Operations (CRUD)</text>

      {/* Arrow split to tools */}
      <path d="M 400 340 L 400 370" stroke="#f59e0b" strokeWidth="3" />
      <path d="M 400 370 L 150 370 L 150 400" stroke="#f59e0b" strokeWidth="2" markerEnd="url(#arrow3)" />
      <path d="M 400 370 L 400 400" stroke="#f59e0b" strokeWidth="2" markerEnd="url(#arrow3)" />
      <path d="M 400 370 L 650 370 L 650 400" stroke="#f59e0b" strokeWidth="2" markerEnd="url(#arrow3)" />
      <defs>
        <marker id="arrow3" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto">
          <polygon points="0,0 10,5 0,10" fill="#f59e0b" />
        </marker>
      </defs>

      {/* Database Tools */}
      <rect x="70" y="400" width="160" height="70" rx="8" fill="#1e293b" stroke="#06b6d4" strokeWidth="2" />
      <text x="150" y="420" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="bold">CREATE Tool</text>
      <text x="150" y="438" textAnchor="middle" fill="#94a3b8" fontSize="10">Insert new tasks</text>
      <text x="150" y="453" textAnchor="middle" fill="#94a3b8" fontSize="10">Set priorities</text>
      <text x="150" y="465" textAnchor="middle" fill="#94a3b8" fontSize="10">Schedule dates</text>

      <rect x="320" y="400" width="160" height="70" rx="8" fill="#1e293b" stroke="#10b981" strokeWidth="2" />
      <text x="400" y="420" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="bold">UPDATE Tool</text>
      <text x="400" y="438" textAnchor="middle" fill="#94a3b8" fontSize="10">Modify tasks</text>
      <text x="400" y="453" textAnchor="middle" fill="#94a3b8" fontSize="10">Change status</text>
      <text x="400" y="465" textAnchor="middle" fill="#94a3b8" fontSize="10">Reschedule</text>

      <rect x="570" y="400" width="160" height="70" rx="8" fill="#1e293b" stroke="#ef4444" strokeWidth="2" />
      <text x="650" y="420" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="bold">DELETE Tool</text>
      <text x="650" y="438" textAnchor="middle" fill="#94a3b8" fontSize="10">Remove tasks</text>
      <text x="650" y="453" textAnchor="middle" fill="#94a3b8" fontSize="10">Archive completed</text>
      <text x="650" y="465" textAnchor="middle" fill="#94a3b8" fontSize="10">Bulk operations</text>

      {/* Arrows to database */}
      <path d="M 150 470 L 150 500 L 400 500" stroke="#06b6d4" strokeWidth="2" />
      <path d="M 400 470 L 400 500" stroke="#10b981" strokeWidth="2" />
      <path d="M 650 470 L 650 500 L 400 500" stroke="#ef4444" strokeWidth="2" />
      <path d="M 400 500 L 400 520" stroke="#a855f7" strokeWidth="3" markerEnd="url(#arrow4)" />
      <defs>
        <marker id="arrow4" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto">
          <polygon points="0,0 10,5 0,10" fill="#a855f7" />
        </marker>
      </defs>

      {/* PostgreSQL Database */}
      <rect x="280" y="520" width="240" height="60" rx="10" fill="#1e293b" stroke="#a855f7" strokeWidth="3" />
      <text x="400" y="540" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="bold">PostgreSQL (Neon)</text>
      <text x="400" y="558" textAnchor="middle" fill="#94a3b8" fontSize="11">Tasks, Users, Priorities, Schedules</text>
      <text x="400" y="573" textAnchor="middle" fill="#94a3b8" fontSize="11">JWT Auth & Sessions</text>

      {/* Side: Memory System */}
      <rect x="30" y="160" width="180" height="80" rx="10" fill="#1e293b" stroke="#ec4899" strokeWidth="2" strokeDasharray="5,5" />
      <text x="120" y="180" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="bold">Agent Memory</text>
      <text x="120" y="198" textAnchor="middle" fill="#94a3b8" fontSize="10">User Preferences</text>
      <text x="120" y="213" textAnchor="middle" fill="#94a3b8" fontSize="10">Task Patterns</text>
      <text x="120" y="228" textAnchor="middle" fill="#94a3b8" fontSize="10">Context History</text>

      {/* Connection to Agent */}
      <path d="M 210 200 L 250 200" stroke="#ec4899" strokeWidth="2" strokeDasharray="5,5" />

      {/* Side: Frontend */}
      <rect x="590" y="160" width="180" height="80" rx="10" fill="#1e293b" stroke="#3b82f6" strokeWidth="2" strokeDasharray="5,5" />
      <text x="680" y="180" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="bold">Next.js Frontend</text>
      <text x="680" y="198" textAnchor="middle" fill="#94a3b8" fontSize="10">React 19 UI</text>
      <text x="680" y="213" textAnchor="middle" fill="#94a3b8" fontSize="10">Real-time Updates</text>
      <text x="680" y="228" textAnchor="middle" fill="#94a3b8" fontSize="10">Smooth Transitions</text>

      {/* Connection to Agent */}
      <path d="M 590 200 L 550 200" stroke="#3b82f6" strokeWidth="2" strokeDasharray="5,5" />

      {/* Backend API */}
      <rect x="30" y="280" width="140" height="60" rx="8" fill="#1e293b" stroke="#8b5cf6" strokeWidth="2" strokeDasharray="5,5" />
      <text x="100" y="300" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">FastAPI Backend</text>
      <text x="100" y="318" textAnchor="middle" fill="#94a3b8" fontSize="10">REST Endpoints</text>
      <text x="100" y="333" textAnchor="middle" fill="#94a3b8" fontSize="10">JWT Auth</text>

      {/* Connection */}
      <path d="M 170 310 L 200 310" stroke="#8b5cf6" strokeWidth="2" strokeDasharray="5,5" />
    </svg>
  );
}
