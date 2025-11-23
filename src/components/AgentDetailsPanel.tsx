import { X, RefreshCw, FileText, Settings, Activity, Zap, Database, Clock } from 'lucide-react';
import { motion } from 'motion/react';

interface AgentDetailsPanelProps {
  agentId: string;
  onClose: () => void;
}

const agentDetails = {
  '1': {
    name: 'DataAnalyzer-Pro',
    model: 'GPT-4 Turbo',
    status: 'healthy',
    avatar: '🔍',
    description: 'Advanced data analysis and sentiment extraction agent with multi-modal processing capabilities.',
    uptime: '99.8%',
    requests: 1248,
    avgLatency: '234ms',
    totalTokens: '2.4M',
    recentTasks: [
      { id: 1, task: 'Sentiment analysis on customer reviews', status: 'completed', time: '2m ago' },
      { id: 2, task: 'Data cleaning pipeline execution', status: 'completed', time: '15m ago' },
      { id: 3, task: 'Statistical report generation', status: 'completed', time: '1h ago' },
      { id: 4, task: 'Trend detection analysis', status: 'running', time: 'ongoing' },
    ],
    resourceUsage: {
      cpu: 45,
      memory: 62,
      network: 38,
    },
  },
  '2': {
    name: 'ContentWriter-v3',
    model: 'Claude 3 Opus',
    status: 'healthy',
    avatar: '✍️',
    description: 'High-quality content generation agent specialized in long-form writing and creative tasks.',
    uptime: '98.5%',
    requests: 892,
    avgLatency: '456ms',
    totalTokens: '1.8M',
    recentTasks: [
      { id: 1, task: 'Blog post about AI trends', status: 'completed', time: '5m ago' },
      { id: 2, task: 'Product description generation', status: 'completed', time: '22m ago' },
      { id: 3, task: 'Email campaign copy', status: 'completed', time: '45m ago' },
    ],
    resourceUsage: {
      cpu: 32,
      memory: 48,
      network: 55,
    },
  },
};

export function AgentDetailsPanel({ agentId, onClose }: AgentDetailsPanelProps) {
  const agent = agentDetails[agentId as keyof typeof agentDetails] || agentDetails['1'];
  
  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
      />
      
      {/* Panel */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed right-0 top-0 bottom-0 w-full max-w-2xl bg-[#111319] border-l border-white/10 z-50 overflow-y-auto custom-scrollbar"
      >
        {/* Header */}
        <div className="sticky top-0 bg-[#111319]/95 backdrop-blur-xl border-b border-white/10 p-6 z-10">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#4A90E2] to-[#14F1F1] flex items-center justify-center text-3xl">
                {agent.avatar}
              </div>
              <div>
                <h2 className="text-2xl mb-1">{agent.name}</h2>
                <p className="text-sm text-white/60">{agent.model}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          
          {/* Status Badge */}
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#14F1F1]/10 ring-2 ring-[#14F1F1]/20 w-fit">
            <div className="w-2 h-2 rounded-full bg-[#14F1F1] animate-pulse"></div>
            <span className="text-sm capitalize">{agent.status}</span>
          </div>
        </div>
        
        <div className="p-6 space-y-6">
          {/* Description */}
          <div className="rounded-2xl bg-white/5 p-6 border border-white/10">
            <h3 className="text-lg mb-3">Behavior Summary</h3>
            <p className="text-white/70 leading-relaxed">{agent.description}</p>
          </div>
          
          {/* Metrics Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-white/5 p-4 border border-white/10">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-[#4A90E2]/10 flex items-center justify-center">
                  <Activity className="w-5 h-5 text-[#4A90E2]" />
                </div>
                <span className="text-sm text-white/60">Uptime</span>
              </div>
              <p className="text-2xl">{agent.uptime}</p>
            </div>
            
            <div className="rounded-2xl bg-white/5 p-4 border border-white/10">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-[#14F1F1]/10 flex items-center justify-center">
                  <Zap className="w-5 h-5 text-[#14F1F1]" />
                </div>
                <span className="text-sm text-white/60">Avg Latency</span>
              </div>
              <p className="text-2xl">{agent.avgLatency}</p>
            </div>
            
            <div className="rounded-2xl bg-white/5 p-4 border border-white/10">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-[#A26BFF]/10 flex items-center justify-center">
                  <Database className="w-5 h-5 text-[#A26BFF]" />
                </div>
                <span className="text-sm text-white/60">Total Tokens</span>
              </div>
              <p className="text-2xl">{agent.totalTokens}</p>
            </div>
            
            <div className="rounded-2xl bg-white/5 p-4 border border-white/10">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-[#FFB547]/10 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-[#FFB547]" />
                </div>
                <span className="text-sm text-white/60">Requests</span>
              </div>
              <p className="text-2xl">{agent.requests}</p>
            </div>
          </div>
          
          {/* Recent Tasks */}
          <div className="rounded-2xl bg-white/5 p-6 border border-white/10">
            <h3 className="text-lg mb-4">Recent Tasks</h3>
            <div className="space-y-3">
              {agent.recentTasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5"
                >
                  <div className="flex-1">
                    <p className="text-sm mb-1">{task.task}</p>
                    <p className="text-xs text-white/50">{task.time}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs ${
                    task.status === 'completed' 
                      ? 'bg-[#14F1F1]/10 text-[#14F1F1]' 
                      : 'bg-[#FFB547]/10 text-[#FFB547]'
                  }`}>
                    {task.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
          
          {/* Resource Usage */}
          <div className="rounded-2xl bg-white/5 p-6 border border-white/10">
            <h3 className="text-lg mb-4">Resource Usage</h3>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-white/70">CPU</span>
                  <span className="text-sm">{agent.resourceUsage.cpu}%</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-[#4A90E2] to-[#14F1F1] rounded-full transition-all"
                    style={{ width: `${agent.resourceUsage.cpu}%` }}
                  ></div>
                </div>
              </div>
              
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-white/70">Memory</span>
                  <span className="text-sm">{agent.resourceUsage.memory}%</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-[#14F1F1] to-[#A26BFF] rounded-full transition-all"
                    style={{ width: `${agent.resourceUsage.memory}%` }}
                  ></div>
                </div>
              </div>
              
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-white/70">Network</span>
                  <span className="text-sm">{agent.resourceUsage.network}%</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-[#A26BFF] to-[#FF6B9D] rounded-full transition-all"
                    style={{ width: `${agent.resourceUsage.network}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Actions */}
          <div className="grid grid-cols-3 gap-4">
            <button className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-[#4A90E2]/10 flex items-center justify-center">
                <RefreshCw className="w-5 h-5 text-[#4A90E2]" />
              </div>
              <span className="text-sm">Restart</span>
            </button>
            
            <button className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-[#14F1F1]/10 flex items-center justify-center">
                <FileText className="w-5 h-5 text-[#14F1F1]" />
              </div>
              <span className="text-sm">View Logs</span>
            </button>
            
            <button className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-[#A26BFF]/10 flex items-center justify-center">
                <Settings className="w-5 h-5 text-[#A26BFF]" />
              </div>
              <span className="text-sm">Edit Config</span>
            </button>
          </div>
        </div>
      </motion.div>
    </>
  );
}
