import { Cpu, TrendingUp, TrendingDown } from 'lucide-react';

const agents = [
  {
    id: '1',
    name: 'DataAnalyzer-Pro',
    model: 'GPT-4',
    status: 'healthy',
    uptime: '99.8%',
    requests: 1248,
    trend: 'up',
    avatar: '🔍',
    color: 'from-[#4A90E2] to-[#14F1F1]',
  },
  {
    id: '2',
    name: 'ContentWriter-v3',
    model: 'Claude 3',
    status: 'healthy',
    uptime: '98.5%',
    requests: 892,
    trend: 'up',
    avatar: '✍️',
    color: 'from-[#14F1F1] to-[#A26BFF]',
  },
  {
    id: '3',
    name: 'CodeReviewer-AI',
    model: 'GPT-4',
    status: 'degraded',
    uptime: '87.2%',
    requests: 534,
    trend: 'down',
    avatar: '💻',
    color: 'from-[#A26BFF] to-[#FF6B9D]',
  },
  {
    id: '4',
    name: 'ImageGen-Ultra',
    model: 'DALL-E 3',
    status: 'offline',
    uptime: '0%',
    requests: 0,
    trend: 'down',
    avatar: '🎨',
    color: 'from-[#FF6B9D] to-[#FFB547]',
  },
  {
    id: '5',
    name: 'SentimentBot-v2',
    model: 'GPT-4',
    status: 'healthy',
    uptime: '99.9%',
    requests: 2104,
    trend: 'up',
    avatar: '😊',
    color: 'from-[#4A90E2] to-[#A26BFF]',
  },
  {
    id: '6',
    name: 'TranslateMax',
    model: 'Claude 3',
    status: 'healthy',
    uptime: '96.4%',
    requests: 756,
    trend: 'up',
    avatar: '🌐',
    color: 'from-[#14F1F1] to-[#4A90E2]',
  },
];

const statusConfig = {
  healthy: { label: 'Healthy', color: 'bg-[#14F1F1]', ring: 'ring-[#14F1F1]/20' },
  degraded: { label: 'Degraded', color: 'bg-[#FFB547]', ring: 'ring-[#FFB547]/20' },
  offline: { label: 'Offline', color: 'bg-[#FF6B9D]', ring: 'ring-[#FF6B9D]/20' },
};

interface AgentsGridProps {
  onSelectAgent: (id: string) => void;
}

export function AgentsGrid({ onSelectAgent }: AgentsGridProps) {
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl mb-1">Active AI Agents</h2>
        <p className="text-sm text-white/50">Monitor and manage your deployed agents</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {agents.map((agent) => {
          const status = statusConfig[agent.status as keyof typeof statusConfig];
          const TrendIcon = agent.trend === 'up' ? TrendingUp : TrendingDown;
          
          return (
            <div
              key={agent.id}
              onClick={() => onSelectAgent(agent.id)}
              className="relative overflow-hidden rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-6 hover:bg-white/[0.07] transition-all cursor-pointer group"
            >
              {/* Gradient Accent */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${agent.color}`}></div>
              
              <div className="flex items-start justify-between mb-4">
                {/* Avatar */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${agent.color} flex items-center justify-center text-2xl`}>
                  {agent.avatar}
                </div>
                
                {/* Status Badge */}
                <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full ${status.ring} ring-2 bg-[#0A0F1C]`}>
                  <div className={`w-2 h-2 rounded-full ${status.color} ${agent.status === 'healthy' ? 'animate-pulse' : ''}`}></div>
                  <span className="text-xs">{status.label}</span>
                </div>
              </div>
              
              {/* Agent Info */}
              <h3 className="text-lg mb-1 group-hover:text-[#4A90E2] transition-colors">{agent.name}</h3>
              <div className="flex items-center gap-2 text-sm text-white/50 mb-4">
                <Cpu className="w-4 h-4" />
                <span>{agent.model}</span>
              </div>
              
              {/* Metrics */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
                <div>
                  <p className="text-xs text-white/50 mb-1">Uptime</p>
                  <p className="text-lg">{agent.uptime}</p>
                </div>
                <div>
                  <p className="text-xs text-white/50 mb-1">Requests</p>
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{agent.requests}</span>
                    <TrendIcon className={`w-4 h-4 ${agent.trend === 'up' ? 'text-[#14F1F1]' : 'text-[#FF6B9D]'}`} />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
