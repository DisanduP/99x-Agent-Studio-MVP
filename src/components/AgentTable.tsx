import { MoreVertical, ExternalLink } from 'lucide-react';

const tableData = [
  {
    id: '1',
    name: 'DataAnalyzer-Pro',
    model: 'GPT-4 Turbo',
    status: 'healthy',
    lastAction: 'Completed sentiment analysis',
    latency: '234ms',
    tokens: '12.4K',
    timestamp: '2m ago',
  },
  {
    id: '2',
    name: 'ContentWriter-v3',
    model: 'Claude 3 Opus',
    status: 'healthy',
    lastAction: 'Generated blog post',
    latency: '456ms',
    tokens: '8.2K',
    timestamp: '5m ago',
  },
  {
    id: '3',
    name: 'CodeReviewer-AI',
    model: 'GPT-4',
    status: 'degraded',
    lastAction: 'Reviewed PR #234',
    latency: '1.2s',
    tokens: '15.6K',
    timestamp: '8m ago',
  },
  {
    id: '4',
    name: 'ImageGen-Ultra',
    model: 'DALL-E 3',
    status: 'offline',
    lastAction: 'Connection timeout',
    latency: '-',
    tokens: '0',
    timestamp: '45m ago',
  },
  {
    id: '5',
    name: 'SentimentBot-v2',
    model: 'GPT-4',
    status: 'healthy',
    lastAction: 'Analyzed customer feedback',
    latency: '189ms',
    tokens: '6.8K',
    timestamp: '1m ago',
  },
  {
    id: '6',
    name: 'TranslateMax',
    model: 'Claude 3 Sonnet',
    status: 'healthy',
    lastAction: 'Translated documentation',
    latency: '312ms',
    tokens: '18.9K',
    timestamp: '3m ago',
  },
  {
    id: '7',
    name: 'SummarizePro',
    model: 'GPT-4',
    status: 'healthy',
    lastAction: 'Summarized research paper',
    latency: '267ms',
    tokens: '4.5K',
    timestamp: '12m ago',
  },
  {
    id: '8',
    name: 'ChatAssist-Plus',
    model: 'Claude 3 Haiku',
    status: 'healthy',
    lastAction: 'Handled support ticket',
    latency: '145ms',
    tokens: '2.1K',
    timestamp: '30s ago',
  },
];

const statusDot = {
  healthy: 'bg-[#14F1F1]',
  degraded: 'bg-[#FFB547]',
  offline: 'bg-[#FF6B9D]',
};

interface AgentTableProps {
  onSelectAgent: (id: string) => void;
}

export function AgentTable({ onSelectAgent }: AgentTableProps) {
  return (
    <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 overflow-hidden">
      <div className="p-6 border-b border-white/10">
        <h2 className="text-xl mb-1">Agent Activity Log</h2>
        <p className="text-sm text-white/50">Detailed view of all agent operations</p>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10">
              <th className="text-left py-4 px-6 text-sm text-white/60">Agent Name</th>
              <th className="text-left py-4 px-6 text-sm text-white/60">Model</th>
              <th className="text-left py-4 px-6 text-sm text-white/60">Status</th>
              <th className="text-left py-4 px-6 text-sm text-white/60">Last Action</th>
              <th className="text-left py-4 px-6 text-sm text-white/60">Latency</th>
              <th className="text-left py-4 px-6 text-sm text-white/60">Tokens Used</th>
              <th className="text-left py-4 px-6 text-sm text-white/60"></th>
            </tr>
          </thead>
          <tbody>
            {tableData.map((row) => (
              <tr
                key={row.id}
                onClick={() => onSelectAgent(row.id)}
                className="border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer group"
              >
                <td className="py-4 px-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4A90E2] to-[#A26BFF] flex items-center justify-center text-sm">
                      {row.name.charAt(0)}
                    </div>
                    <span>{row.name}</span>
                  </div>
                </td>
                <td className="py-4 px-6 text-white/70">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#4A90E2]"></div>
                    {row.model}
                  </div>
                </td>
                <td className="py-4 px-6">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${statusDot[row.status as keyof typeof statusDot]} ${row.status === 'healthy' ? 'animate-pulse' : ''}`}></div>
                    <span className="text-sm capitalize">{row.status}</span>
                  </div>
                </td>
                <td className="py-4 px-6 text-white/70">
                  <div>
                    <p className="text-sm">{row.lastAction}</p>
                    <p className="text-xs text-white/40 mt-0.5">{row.timestamp}</p>
                  </div>
                </td>
                <td className="py-4 px-6">
                  <span className={`px-3 py-1 rounded-full text-sm ${
                    row.latency === '-' 
                      ? 'bg-white/5 text-white/40' 
                      : parseFloat(row.latency) > 500 
                        ? 'bg-[#FFB547]/10 text-[#FFB547]' 
                        : 'bg-[#14F1F1]/10 text-[#14F1F1]'
                  }`}>
                    {row.latency}
                  </span>
                </td>
                <td className="py-4 px-6 text-white/70">{row.tokens}</td>
                <td className="py-4 px-6">
                  <button className="w-8 h-8 rounded-xl bg-white/0 hover:bg-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {/* Footer */}
      <div className="p-4 border-t border-white/10 flex items-center justify-between text-sm text-white/50">
        <span>Showing 8 of 24 agents</span>
        <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
          View All
          <ExternalLink className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
